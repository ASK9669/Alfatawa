import { connectDB } from '@/lib/db';
import Fatwa from '@/models/Fatwa';
import { mobileJson, publicFatwa } from '@/lib/mobileApi';

export async function GET(request, { params }) {
  try {
    await connectDB();

    // Get the slug from the URL
    const { slug } = await params;

    // Find only a published fatwa
    const fatwa = await Fatwa.findOne({
      slug,
      status: 'Published',
    })
      .populate('category', 'nameOromo nameArabic slug')
      .select(
        'number slug titleOromo titleArabic questionOromo answerOromo youtubeUrl category publishedAt'
      )
      .lean();

    // Return 404 if the fatwa does not exist
    if (!fatwa) {
      return mobileJson(
        { error: 'Fatwa not found.' },
        404
      );
    }

    return mobileJson({
      fatwa: publicFatwa(fatwa),
    });
  } catch (error) {
    console.error('Mobile single fatwa API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve this fatwa.' },
      500
    );
  }
}
