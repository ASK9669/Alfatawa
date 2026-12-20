import { connectDB } from '@/lib/db';
import Program from '@/models/Program';
import Episode from '@/models/Episode';
import { mobileJson } from '@/lib/mobileApi';

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { slug, number } = await params;
    const episodeNumber = Number(number);

    if (
      !Number.isSafeInteger(episodeNumber) ||
      episodeNumber < 1
    ) {
      return mobileJson(
        { error: 'Invalid episode number.' },
        400
      );
    }

    // Find the visible program
    const program = await Program.findOne({
      slug,
      visible: true,
    })
      .select('titleOromo slug')
      .lean();

    if (!program) {
      return mobileJson(
        { error: 'Program not found.' },
        404
      );
    }

    // Find the requested visible episode
    const episode = await Episode.findOne({
      program: program._id,
      number: episodeNumber,
      visible: true,
    })
      .select('number titleOromo youtubeId')
      .lean();

    if (!episode) {
      return mobileJson(
        { error: 'Episode not found.' },
        404
      );
    }

    // Retrieve all visible episodes for navigation
    const episodes = await Episode.find({
      program: program._id,
      visible: true,
    })
      .select('number titleOromo youtubeId')
      .sort({ number: 1 })
      .lean();

    const currentIndex = episodes.findIndex(
      (item) => item.number === episodeNumber
    );

    const previous = currentIndex > 0
      ? episodes[currentIndex - 1]
      : null;

    const next = currentIndex < episodes.length - 1
      ? episodes[currentIndex + 1]
      : null;

    return mobileJson({
      program: {
        titleOromo: program.titleOromo,
        slug: program.slug,
      },

      episode: {
        number: episode.number,
        titleOromo: episode.titleOromo,
        youtubeId: episode.youtubeId,
        youtubeUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(episode.youtubeId)}`,
      },

      previous: previous
        ? {
            number: previous.number,
            titleOromo: previous.titleOromo,
          }
        : null,

      next: next
        ? {
            number: next.number,
            titleOromo: next.titleOromo,
          }
        : null,

      totalEpisodes: episodes.length,

      episodes: episodes.map((item) => ({
        number: item.number,
        titleOromo: item.titleOromo,
      })),
    });
  } catch (error) {
    console.error('Mobile episode API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve this episode.' },
      500
    );
  }
}
