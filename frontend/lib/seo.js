import { SITE_NAME, SITE_URL } from '@/lib/site';

const SOCIAL_IMAGE = '/Al-Fataawaa.png';

export function createPageMetadata({
  title,
  description,
  canonical,
  type = 'website',
}) {
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'om_ET',
      images: [
        {
          url: SOCIAL_IMAGE,
          width: 1254,
          height: 1254,
          alt: 'Posterii sagantaa Al-Fataawaa Afaan Oromoo',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [new URL(SOCIAL_IMAGE, SITE_URL).toString()],
    },
  };
}

export function createBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, SITE_URL).toString(),
    })),
  };
}

export function describe(text, limit = 160) {
  const normalized = String(text || '').replace(/\s+/g, ' ').trim();
  if (normalized.length <= limit) return normalized;
  return `${normalized.slice(0, limit - 1).trimEnd()}…`;
}
