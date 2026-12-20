import { connectDB } from '@/lib/db';
import Program from '@/models/Program';
import Episode from '@/models/Episode';
import { mobileJson } from '@/lib/mobileApi';

export async function GET() {
  try {
    await connectDB();

    // Retrieve visible programs
    const programs = await Program.find({ visible: true })
      .select('titleOromo slug descriptionOromo order')
      .sort({ order: 1, createdAt: 1 })
      .lean();

    // Count visible episodes for each program
    const episodeCounts = await Episode.aggregate([
      { $match: { visible: true } },
      {
        $group: {
          _id: '$program',
          count: { $sum: 1 },
        },
      },
    ]);

    // Convert episode counts into a lookup object
    const counts = new Map(
      episodeCounts.map((item) => [
        item._id.toString(),
        item.count,
      ])
    );

    // Prepare public program information
    const result = programs.map((program) => ({
      titleOromo: program.titleOromo,
      slug: program.slug,
      descriptionOromo: program.descriptionOromo || '',
      episodeCount: counts.get(program._id.toString()) || 0,
    }));

    return mobileJson({ programs: result });
  } catch (error) {
    console.error('Mobile programs API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve programs.' },
      500
    );
  }
}
