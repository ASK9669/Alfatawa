import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { connectDB } from '@/lib/db';
import Program from '@/models/Program';
import Episode from '@/models/Episode';
import { getLocale } from '@/lib/locale';
import { translate } from '@/lib/messages';
import { createBreadcrumbSchema, createPageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = createPageMetadata({
  title: 'Barnoota Islaamaa Afaan Oromoo',
  description:
    'Sagantaalee, viidiyoo fi barnoota Islaamaa Afaan Oromoo ilaali.',
  canonical: '/youtube',
});

async function ProgramList({ locale }) {
  await connection();
  await connectDB();

  const programs = await Program.find({ visible: true })
    .sort({ order: 1, createdAt: 1 })
    .lean();
  const counts = await Episode.aggregate([
    { $match: { visible: true } },
    { $group: { _id: '$program', n: { $sum: 1 } } },
  ]);
  const countBy = Object.fromEntries(counts.map((c) => [String(c._id), c.n]));

  if (programs.length === 0) {
    return (
      <p className="text-muted">
        {translate(locale, 'youtube.none', 'sagantaan hin jiru.')}
      </p>
    );
  }

  return (
    <ul className="divide-y border-y">
      {programs.map((p) => (
        <li key={String(p._id)}>
          <Link href={`/youtube/${p.slug}`} className="block px-1 py-5 hover:bg-surface">
            <h2 className="text-xl font-semibold text-primary" lang="om" dir="auto">
              {p.titleOromo}
            </h2>
            {p.descriptionOromo && (
              <p className="mt-1 line-clamp-2 text-muted" lang="om" dir="auto">
                {p.descriptionOromo}
              </p>
            )}
            <p className="mt-2 text-sm text-muted">
              {countBy[String(p._id)] || 0} {translate(locale, 'youtube.parts', 'parts')}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function YouTubePage() {
  const locale = await getLocale();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Fuula jalqabaa', path: '/' },
          { name: 'Sagantaalee', path: '/youtube' },
        ])}
      />
      <h1 className="mb-6 text-3xl font-semibold bg-[#064e35] border-4 border-blue-500 text-white py-4 px-6 rounded-lg shadow-lg">
        {translate(locale, 'youtube.title', 'Sagantaalee YouTube')}
      </h1>
      <Suspense
        fallback={
          <p className="text-muted">
            {translate(locale, 'youtube.loading', 'Loading...')}
          </p>
        }
      >
        <ProgramList locale={locale} />
      </Suspense>
    </main>
  );
}