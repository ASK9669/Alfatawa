import { Suspense } from "react";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import { SITE_NAME } from "@/lib/site";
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
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: "Alfataawaa Afaan Oromoo||Dr Jibriil Qamar",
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
      </head>

      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
