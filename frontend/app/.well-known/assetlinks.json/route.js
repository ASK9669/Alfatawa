import { connection } from 'next/server';

const SHA256_FINGERPRINT_PATTERN = /^(?:[0-9A-Fa-f]{2}:){31}[0-9A-Fa-f]{2}$/;

export async function GET() {
  await connection();

  const fingerprints = (process.env.ANDROID_APP_SHA256_CERT_FINGERPRINTS || '')
    .split(',')
    .map((fingerprint) => fingerprint.trim())
    .filter(Boolean);

  if (
    fingerprints.length === 0 ||
    fingerprints.some((fingerprint) => !SHA256_FINGERPRINT_PATTERN.test(fingerprint))
  ) {
    return Response.json(
      { error: 'Valid Android signing certificate fingerprints are not configured.' },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      },
    );
  }

  return Response.json(
    [
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: {
          namespace: 'android_app',
          package_name: 'com.alfataawaa.mobile',
          sha256_cert_fingerprints: fingerprints,
        },
      },
    ],
    {
      headers: { 'Cache-Control': 'public, max-age=3600' },
    },
  );
}
