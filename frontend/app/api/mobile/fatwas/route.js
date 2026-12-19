import { connectDB } from '@/lib/db';
import Fatwa from '@/models/Fatwa';
import Category from '@/models/Category';
import {
  mobileJson,
  escapeSearchRegex,
  publicFatwa,
} from '@/lib/mobileApi';

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    // Read search and filter parameters
    const search = (searchParams.get('q') || '').trim().slice(0, 100);
    const categorySlug = (searchParams.get('category') || '').trim();

    // Validate pagination
    const pageValue = Number.parseInt(searchParams.get('page') || '1', 10);
    const limitValue = Number.parseInt(searchParams.get('limit') || '10', 10);

    const page = Number.isFinite(pageValue) && pageValue > 0
      ? pageValue
      : 1;

    const limit = Number.isFinite(limitValue)
      ? Math.min(Math.max(limitValue, 1), 30)
      : 10;

    // Only published fatwas are publicly visible
    const filter = { status: 'Published' };

    // Filter by category slug
    if (categorySlug) {
      const category = await Category.findOne({ slug: categorySlug })
        .select('_id')
        .lean();

      if (!category) {
        return mobileJson({
          fatwas: [],
          pagination: {
            page,
            limit,
            total: 0,
            totalPages: 0,
          },
        });
      }

      filter.category = category._id;
    }

    // Search question, answer, and fatwa number
    if (search) {
      const regex = new RegExp(escapeSearchRegex(search), 'i');

      const searchConditions = [
        { questionOromo: regex },
        { answerOromo: regex },
      ];

      if (/^\d{1,9}$/.test(search)) {
        searchConditions.push({ number: Number(search) });
      }

      filter.$or = searchConditions;
    }

    // Count matching fatwas
    const total = await Fatwa.countDocuments(filter);

    // Retrieve one page of fatwas
    const results = await Fatwa.find(filter)
      .populate('category', 'nameOromo nameArabic slug')
      .select(
        'number slug titleOromo titleArabic questionOromo answerOromo youtubeUrl category publishedAt'
      )
      .sort({ number: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return mobileJson({
      fatwas: results.map(publicFatwa),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Mobile fatwas API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve fatwas.' },
      500
    );
  }
}
