import { cookies } from "next/headers";
import { LANGUAGE_COOKIE } from "@/lib/language";

export { LANGUAGE_COOKIE };

export async function getLocale() {
  const cookieStore = await cookies();
  return cookieStore.get(LANGUAGE_COOKIE)?.value === "ar" ? "ar" : "om";
}
