import LocaleProvider from "@/components/LocaleProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getLocale } from "@/lib/locale";

export default async function SiteShell({ children }) {
  const locale = await getLocale();

  return (
    <LocaleProvider initialLocale={locale}>
      <SiteHeader locale={locale} />
      <div className="flex-1">{children}</div>
      <SiteFooter locale={locale} />
    </LocaleProvider>
  );
}
