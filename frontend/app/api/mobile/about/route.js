import { connectDB } from '@/lib/db';
import About from '@/models/About';
import { mobileJson } from '@/lib/mobileApi';

export async function GET() {
  try {
    await connectDB();

    // Retrieve the Sheikh's public information
    const about = await About.findOne({ key: 'sheikh' })
      .select(
        'nameOromo nameArabic photoUrl biographyOromo biographyArabic education works timeline'
      )
      .lean();

    if (!about) {
      return mobileJson(
        { error: 'About information not found.' },
        404
      );
    }

    return mobileJson({
      about: {
        nameOromo: about.nameOromo || '',
        nameArabic: about.nameArabic || '',
        photoUrl: about.photoUrl || '',
        biographyOromo: about.biographyOromo || '',
        biographyArabic: about.biographyArabic || '',
        education: about.education || [],
        works: about.works || [],
        timeline: about.timeline || [],
      },

      // Videos already displayed on the website's About page
      videos: [
        {
          title: 'Seenaa Gabaabaa Dr Jibriil Qamar',
          description: 'Africa TV waliin',
          youtubeUrl: 'https://youtu.be/fUkEYT1QEII?si=grK9ck8zyoZQsF-P',
        },
        {
          title: 'Simannaa Dr Jibriil Qamar',
          description: 'Magaalaa Adaamaatti NuralHuda TV',
          youtubeUrl: 'https://www.youtube.com/watch?v=ALOmFui3X8k&pp=ygUac2ltYW5uYWEgRHIgamlicm9vbCBxYW1hciA%3D',
        },
      ],
    });
  } catch (error) {
    console.error('Mobile about API error:', error);

    return mobileJson(
      { error: 'Unable to retrieve About information.' },
      500
    );
  }
}
