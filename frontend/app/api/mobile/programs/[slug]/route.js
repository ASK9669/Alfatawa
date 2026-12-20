import { connectDB } from '@/lib/db';
import Program from '@/models/Program';
import Episode from '@/models/Episode';
import { mobileJson } from '@/lib/mobileApi';

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { slug } = await params;

    // Find the requested visible program
    const program = await Program.findOne({
      slug,
      visible: true,
    })
      .select('titleOromo slug descriptionOromo')
      .lean();

    if (!program) {
      return mobileJson(
        { error: 'Program not found.' },
        404
      );
    }

    // Retrieve visible episodes belonging to this program
    const episodes = await Episode.find({
      program: program._id,
      visible: true,
    })
      .select('number titleOromo youtubeId')
      .sort({ number: 1 })
      .lean();

    return mobileJson({
      program: {
        titleOromo: program.titleOromo,
        slug: program.slug,
        descriptionOromo: program.descriptionOromo || '',
      },
      episodes: episodes.map((episode) => ({
        number: episode.number,
        titleOromo: episode.titleOromo,
      })),
    });
  } catch (error) {
    console.error('Mobile program details API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve program episodes.' },
      500
    );
  }
}
