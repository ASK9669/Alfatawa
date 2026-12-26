"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { LANGUAGE_COOKIE } from "@/lib/language";

const LocaleContext = createContext(null);

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}

export default function LocaleProvider({ initialLocale, children }) {
  const [locale, setLocale] = useState(initialLocale);
  const router = useRouter();

  function changeLocale(nextLocale) {
    if (nextLocale !== "om" && nextLocale !== "ar") return;
    document.cookie = `${LANGUAGE_COOKIE}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.documentElement.lang = nextLocale === "ar" ? "ar" : "om";
    document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
    setLocale(nextLocale);
    router.refresh();
  }

  return (
    <LocaleContext.Provider value={{ locale, changeLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
