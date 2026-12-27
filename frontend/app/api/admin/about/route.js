import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';
import About from '@/models/About';

function alignedLines(value, maxItems, maxLength) {
  return String(value || '')
    .split(/\r?\n/)
    .slice(0, maxItems)
    .map((line) => line.trim().slice(0, maxLength));
}

function pairedLines(value, translatedValue, maxItems, maxLength) {
  const sourceLines = String(value || '').split(/\r?\n/);
  const translatedLines = String(translatedValue || '').split(/\r?\n/);
  const source = [];
  const translated = [];

  for (
    let index = 0;
    index < sourceLines.length && source.length < maxItems;
    index += 1
  ) {
    const line = sourceLines[index].trim().slice(0, maxLength);
    if (!line) continue;

    source.push(line);
    translated.push(
      (translatedLines[index] || '').trim().slice(0, maxLength),
    );
  }

  return { source, translated };
}

export async function PUT(request) {
  try {
    // only a logged-in admin may continue
    const admin = await getAdminFromCookie();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const nameOromo = String(body.nameOromo || '').trim().slice(0, 200);
    const nameArabic = String(body.nameArabic || '').trim().slice(0, 200);
    const photoUrl = String(body.photoUrl || '').trim();
    const biographyOromo = String(body.biographyOromo || '').trim();
    const biographyArabic = String(body.biographyArabic || '').trim();

    // photo: a file in the public folder (/sheikh.jpg) or an https address
    if (photoUrl && !/^(\/[A-Za-z0-9._\-\/]+|https:\/\/\S+)$/.test(photoUrl)) {
      return NextResponse.json(
        { error: 'Photo must look like /sheikh.jpg or start with https://' },
        { status: 400 }
      );
    }
    if (biographyOromo.length > 20000 || biographyArabic.length > 20000) {
      return NextResponse.json({ error: 'A biography is too long.' }, { status: 400 });
    }

    const educationFields = pairedLines(
      body.education,
      body.educationArabic,
      30,
      300,
    );
    const worksFields = pairedLines(
      body.works,
      body.worksArabic,
      50,
      300,
    );
    const { source: education, translated: educationArabic } = educationFields;
    const { source: works, translated: worksArabic } = worksFields;
    const hasTimelineArabic = Object.hasOwn(body, 'timelineArabic');
    const timelineArabic = hasTimelineArabic
      ? alignedLines(body.timelineArabic, 50, 420)
          .map((line) => {
            const i = line.indexOf('|');
            return (i === -1 ? line : line.slice(i + 1)).trim();
          })
      : [];
    const timelineEntries = alignedLines(body.timeline, 50, 400)
      .map((line, index) => {
        const i = line.indexOf('|');
        const entry =
          i === -1
            ? { year: '', text: line }
            : {
                year: line.slice(0, i).trim().slice(0, 20),
                text: line.slice(i + 1).trim(),
              };
        return { ...entry, index };
      })
      .filter((t) => t.text);
    const videos = String(body.videos || '')
      .split(/\r?\n/)
      .map((line) => {
        const [
          youtubeUrl = '',
          title = '',
          titleArabic = '',
          description = '',
          descriptionArabic = '',
        ] = line.split('|').map((part) => part.trim());
        return {
          youtubeUrl: youtubeUrl.slice(0, 1000),
          title: title.slice(0, 200),
          titleArabic: titleArabic.slice(0, 200),
          description: description.slice(0, 1000),
          descriptionArabic: descriptionArabic.slice(0, 1000),
        };
      })
      .filter((video) => video.youtubeUrl && (video.title || video.titleArabic))
      .slice(0, 30);

    await connectDB();
    const existingAbout = await About.findOne({ key: 'sheikh' }).lean();
    const timeline = timelineEntries.map(({ index, ...entry }) => ({
      ...entry,
      textArabic: hasTimelineArabic
        ? timelineArabic[index] || ''
        : existingAbout?.timeline?.[index]?.textArabic || '',
    }));
    const updates = {
      nameOromo,
      nameArabic,
      photoUrl,
      biographyOromo,
      biographyArabic,
      education,
      works,
      timeline,
    };

    if (Object.hasOwn(body, 'educationArabic')) {
      updates.educationArabic = educationArabic;
    }
    if (Object.hasOwn(body, 'worksArabic')) {
      updates.worksArabic = worksArabic;
    }
    if (Object.hasOwn(body, 'videos')) {
      updates.videos = videos;
    }

    await About.findOneAndUpdate(
      { key: 'sheikh' },
      { $set: updates },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('PUT /api/admin/about failed:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}