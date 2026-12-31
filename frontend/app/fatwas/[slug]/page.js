import { cache, Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { connectDB } from '@/lib/db';
import Fatwa from '@/models/Fatwa';
import '@/models/Category';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import FatwaNumber from '@/components/FatwaNumber';
import { getLocale } from '@/lib/locale';
import { translate, translatedCategory } from '@/lib/messages';
import JsonLd from '@/components/JsonLd';
import {
  createBreadcrumbSchema,
  createPageMetadata,
  describe,
} from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// cache() lets the page and its metadata share one database query
const getFatwa = cache(async (slug) => {
  await connection();
  await connectDB();
  return Fatwa.findOne({ slug, status: 'Published' })
    .populate('category', 'nameOromo nameArabic slug')
    .lean();
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const fatwa = await getFatwa(slug);

  if (!fatwa) {
    return { title: 'Not found', robots: { index: false } };
  }

  const title = fatwa.titleOromo || fatwa.questionOromo || `Fatwaa ${fatwa.number}`;
  const description =
    describe(fatwa.questionOromo) ||
    describe(fatwa.answerOromo) ||
    `Fatwaa lakkoofsa ${fatwa.number} Afaan Oromootiin.`;

  return createPageMetadata({
    title: `Fatwaa ${fatwa.number}: ${title}`,
    description,
    canonical: `/fatwas/${encodeURIComponent(fatwa.slug)}`,
    type: 'article',
  });
}

function formatDate(date, locale) {
  return new Date(date).toLocaleDateString(locale === 'ar' ? 'ar' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

async function FatwaContent({ params, locale }) {
  const { slug } = await params;
  const fatwa = await getFatwa(slug);
  if (!fatwa) notFound();
  const heading =
    locale === 'ar' && fatwa.titleArabic
      ? fatwa.titleArabic
      : fatwa.titleOromo || fatwa.questionOromo || `Fatwaa ${fatwa.number}`;
  const articlePath = `/fatwas/${encodeURIComponent(fatwa.slug)}`;
  const relatedFatwas = fatwa.category
    ? await Fatwa.find({
        status: 'Published',
        category: fatwa.category._id,
        _id: { $ne: fatwa._id },
        slug: { $type: 'string', $ne: '' },
      })
        .sort({ publishedAt: -1, number: -1 })
        .limit(4)
        .select('number slug titleOromo questionOromo')
        .lean()
    : [];
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline:
      fatwa.titleOromo || fatwa.questionOromo || `Fatwaa ${fatwa.number}`,
    ...(descriptionForArticle(fatwa) && {
      description: descriptionForArticle(fatwa),
    }),
    ...(fatwa.answerOromo && { articleBody: fatwa.answerOromo }),
    ...(fatwa.category?.nameOromo && {
      articleSection: fatwa.category.nameOromo,
    }),
    ...(fatwa.publishedAt && {
      datePublished: new Date(fatwa.publishedAt).toISOString(),
    }),
    ...(fatwa.updatedAt && {
      dateModified: new Date(fatwa.updatedAt).toISOString(),
    }),
    inLanguage: 'om',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': new URL(articlePath, SITE_URL).toString(),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };

  return (
    <article>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Fuula jalqabaa', path: '/' },
          { name: 'Fatwaalee', path: '/fatwas' },
          { name: heading, path: articlePath },
        ])}
      />
      <Link href="/fatwas" className="text-sm font-medium text-primary hover:underline">
        {translate(locale, 'fatwa.back', 'Back to all fatwas')}
      </Link>

      <header className="mt-5 border-b pb-6">
        <FatwaNumber number={fatwa.number} large />
        <h1
          className="mt-3 text-2xl font-semibold"
          lang={locale === 'ar' && fatwa.titleArabic ? 'ar' : 'om'}
          dir={locale === 'ar' && fatwa.titleArabic ? 'rtl' : 'auto'}
        >
          {heading}
        </h1>
        <p className="mt-3 text-sm text-muted">
          {fatwa.category && (
            <Link
              href={`/fatwas?category=${fatwa.category.slug}`}
              className="font-medium text-primary hover:underline"
            >
              {locale === 'ar'
                ? fatwa.category.nameArabic ||
                  translatedCategory(locale, fatwa.category.slug, fatwa.category.nameOromo)
                : fatwa.category.nameOromo}
            </Link>
          )}
          {fatwa.category && fatwa.publishedAt && ' | '}
          {fatwa.publishedAt && (
            <time dateTime={new Date(fatwa.publishedAt).toISOString()}>
              {formatDate(fatwa.publishedAt, locale)}
            </time>
          )}
        </p>
      </header>

      <section className="mt-8">
        <h2 className="text-sm font-semibold text-muted">
          {translate(locale, 'fatwa.question', 'Question')}
        </h2>
        <blockquote className="mt-2 max-w-[65ch] border-s-4 border-primary ps-4 text-lg">
          <p className="whitespace-pre-line" lang="om" dir="auto">
            {fatwa.questionOromo}
          </p>
        </blockquote>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-semibold text-muted">
          {translate(locale, 'fatwa.answer', 'Answer')}
        </h2>
        <div className="mt-2 max-w-[65ch] whitespace-pre-line text-lg leading-8">
          <span lang="om" dir="auto">{fatwa.answerOromo}</span>
        </div>
      </section>

      {fatwa.youtubeUrl && (
        <section className="mt-10">
          <h2 className="mb-3 text-sm font-semibold text-muted">
            {translate(locale, 'fatwa.watch', 'Watch the program')}
          </h2>
          <YouTubeEmbed url={fatwa.youtubeUrl} />
        </section>
      )}

      {relatedFatwas.length > 0 && (
        <section className="mt-10 border-t pt-6">
          <h2 className="text-lg font-semibold">
            {translate(locale, 'fatwa.related', 'Fatwaalee walqabatan')}
          </h2>
          <ul className="mt-3 space-y-2">
            {relatedFatwas.map((related) => (
              <li key={related._id.toString()}>
                <Link
                  href={`/fatwas/${encodeURIComponent(related.slug)}`}
                  className="text-primary hover:underline"
                >
                  {related.titleOromo ||
                    related.questionOromo ||
                    `Fatwaa ${related.number}`}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

function descriptionForArticle(fatwa) {
  return (
    describe(fatwa.questionOromo) ||
    describe(fatwa.answerOromo) ||
    undefined
  );
}

export default async function FatwaPage({ params }) {
  const locale = await getLocale();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Suspense
        fallback={
          <p className="text-muted">
            {translate(locale, 'fatwas.loading', 'Loading...')}
          </p>
        }
      >
        <FatwaContent params={params} locale={locale} />
      </Suspense>
    </main>
  );
}