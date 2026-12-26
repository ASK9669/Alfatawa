"use client";

import { translate } from "@/lib/messages";
import { useLocale } from "./LocaleProvider";

export default function LanguageSwitcher() {
  const { locale, changeLocale } = useLocale();

  return (
    <label className="flex items-center">
      <span className="sr-only">
        {translate(locale, "language", "Language")}
      </span>
      <select
        aria-label={translate(locale, "language", "Language")}
        value={locale}
        onChange={(event) => changeLocale(event.target.value)}
        className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink"
      >
        <option value="om">Afaan Oromoo</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );
}
