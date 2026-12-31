This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Languages

The website supports Afaan Oromoo and an Arabic interface. Visitors can switch languages from the header; their choice is saved in the browser. Fatwa and program content remains in its source language unless an Arabic translation is available.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## SEO and Google Search Console

The public origin is configured with `SITE_URL` (defaults to
`https://alfatawa.vercel.app`). Set it to the canonical website origin in the
hosting environment if the public domain changes. The app provides
`/sitemap.xml`, `/robots.txt`, canonical metadata, and structured data for
public content.

To configure Google Search Console:

1. Add and verify the site using a Domain property (DNS) or URL-prefix
   property. Use the verification method and value provided by Google; do not
   copy a token from another environment.
2. Submit `https://alfatawa.vercel.app/sitemap.xml`.
3. Use URL Inspection on the home page and representative published fatwa and
   program URLs after deployment.
4. Review Page indexing/Crawl stats and Search results performance regularly.
   Fix canonical or crawl errors before requesting re-indexing.

## Android App Links

Android App Links use the website host and require
`ANDROID_APP_SHA256_CERT_FINGERPRINTS` in the hosting environment. Set it to
the actual SHA-256 signing certificate fingerprint(s), separated by commas.
For a Play-distributed app, use the app-signing certificate shown in Play
Console; include any additional certificate only when it is genuinely used to
sign distributed builds. The `/.well-known/assetlinks.json` endpoint returns
503 until at least one valid fingerprint is configured, so domain
verification cannot succeed before then. No signing fingerprint is committed
to source.

Fatwa and program share links use the website as their fallback. The mobile
build may set `VITE_WEBSITE_URL` to the canonical origin; it defaults to
`https://alfatawa.vercel.app`.
