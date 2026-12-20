import { NextResponse } from 'next/server';

// Standard response for mobile API requests
export function mobileJson(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

// Safely prepare user search text for MongoDB regex
export function escapeSearchRegex(value) {
  return value
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/['’‘ʼ`´]/g, "['’‘ʼ`´]");
}

// Return only public information about a fatwa
export function publicFatwa(fatwa) {
  return {
    number: fatwa.number,
    slug: fatwa.slug,
    titleOromo: fatwa.titleOromo || '',
    titleArabic: fatwa.titleArabic || '',
    questionOromo: fatwa.questionOromo || '',
    answerOromo: fatwa.answerOromo || '',
    youtubeUrl: fatwa.youtubeUrl || '',
    category: fatwa.category
      ? {
          nameOromo: fatwa.category.nameOromo || '',
          nameArabic: fatwa.category.nameArabic || '',
          slug: fatwa.category.slug || '',
        }
      : null,
    publishedAt: fatwa.publishedAt || null,
  };
}
