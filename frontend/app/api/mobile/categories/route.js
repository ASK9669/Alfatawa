import { connectDB } from '@/lib/db';
import Category from '@/models/Category';
import { mobileJson } from '@/lib/mobileApi';

export async function GET() {
  try {
    await connectDB();

    const categories = await Category.find()
      .select('nameOromo nameArabic slug')
      .sort({ nameOromo: 1 })
      .lean();

    return mobileJson({ categories });
  } catch (error) {
    console.error('Mobile categories API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve categories.' },
      500
    );
  }
}
