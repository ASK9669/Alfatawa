import { Suspense } from "react";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// sets the saved or system theme before the page is drawn, so there is no flash of the wrong colors
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;
const languageScript = `(function(){var c=document.cookie.split('; ').find(function(v){return v.indexOf('site-language=')===0;});var l=c&&c.split('=')[1]==='ar'?'ar':'om';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';})();`;
const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Al-Fataawaa Afaan Oromoo",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Al-Fataawaa Afaan Oromoo keessatti gaaffii fi deebii Islaamaa, fatwaalee, barnoota, sagantaalee viidiyoo fi sagalee argadhu.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "om_ET",
    title: "Al-Fataawaa Afaan Oromoo",
    description:
      "Gaaffii fi deebii Islaamaa, fatwaalee fi barnoota Afaan Oromootiin.",
    url: "/",
    images: [
      {
        url: "/Al-Fataawaa.png",
        width: 1254,
        height: 1254,
        alt: "Posterii sagantaa Al-Fataawaa Afaan Oromoo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Al-Fataawaa Afaan Oromoo",
    description:
      "Gaaffii fi deebii Islaamaa, fatwaalee fi barnoota Afaan Oromootiin.",
    images: [new URL("/Al-Fataawaa.png", SITE_URL).toString()],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      sameAs: [
        "https://web.facebook.com/profile.php?id=100084981543645",
        "https://www.tiktok.com/@drjibrilqamar12",
        "https://t.me/drjibrilkemerofficial",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "om",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="om"
      dir="ltr"
      suppressHydrationWarning
      className={`${plex.variable} ${plexArabic.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: languageScript }} />
        <JsonLd data={structuredData} />
      </head>

      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
