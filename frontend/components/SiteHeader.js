import { Suspense } from "react";
import Link from "next/link";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { translate } from "@/lib/messages";
import { SITE_NAME, LINKS } from "@/lib/site";

// shown for an instant while the browser works out which page is open
function PlainLinks({ links }) {
  return (
    <ul className="-mx-2 flex gap-1 overflow-x-auto">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className="block whitespace-nowrap rounded-md px-3 py-2.5 text-sm font-medium hover:bg-primary/10"
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SiteHeader({ locale }) {
  const localizedLinks = LINKS.map((link) => ({
    ...link,
    label: translate(locale, link.translationKey, link.label),
  }));

  return (
    <header className="sticky top-0 z-50 border-b bg-white dark:bg-surface">
      <div className="relative mx-auto max-w-3xl px-4 pt-4 pb-2 bg-white dark:bg-surface sm:flex sm:items-center sm:justify-between sm:gap-6 sm:pb-4">
        <Link href="/" className="flex items-center gap-3 pe-44 sm:pe-0">
          <img
            src="/favicon.ico"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-full object-contain"
          />
          <span
            lang={locale === "ar" ? "ar" : "en"}
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="text-lg font-semibold tracking-tight  text-primary"
          >
            {translate(locale, "site.brand", SITE_NAME)}
          </span>
        </Link>
        <nav
          aria-label={translate(locale, "nav.menu", "Main menu")}
          className="mt-2 sm:mt-0 sm:flex-1"
        >
          <Suspense fallback={<PlainLinks links={localizedLinks} />}>
            <NavLinks links={localizedLinks} />
          </Suspense>
        </nav>
        <div className="absolute end-4 top-3.5 flex items-center gap-2 sm:static">
          <LanguageSwitcher />
          <ThemeToggle locale={locale} />
        </div>
      </div>
    </header>
  );
}