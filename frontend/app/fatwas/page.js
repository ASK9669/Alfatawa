import { Suspense } from "react";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import Fatwa from "@/models/Fatwa";
import Category from "@/models/Category";
import { connection } from "next/server";
import { getLocale } from "@/lib/locale";
import { translate, translatedCategory } from "@/lib/messages";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: "Fatwaalee Afaan Oromoo",
  description:
    "Gaaffii fi deebii Islaamaa Afaan Oromootiin. Fatwaalee Ibaadaa, Mu'aamalaa fi Maatii keessa barbaadi.",
  canonical: "/fatwas",
});

const PAGE_SIZE = 10;
const APOSTROPHES = /[’‘ʼ`´]/g;

function buildSearchFilter(q) {
  const clean = q.replace(APOSTROPHES, "'").trim().slice(0, 100);
  if (!clean) return null;

  const pattern = clean
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/'/g, "['’‘ʼ`´]");

  const rx = new RegExp(pattern, "i");

  const or = [{ questionOromo: rx }, { answerOromo: rx }];

  if (/^\d{1,9}$/.test(clean)) {
    or.push({ number: Number(clean) });
  }

  return { $or: or };
}

function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

function listLink(categorySlug, q, page) {
  const p = new URLSearchParams();

  if (categorySlug) p.set("category", categorySlug);
  if (q) p.set("q", q);
  if (page && page > 1) p.set("page", String(page));

  const s = p.toString();
  return s ? `/fatwas?${s}` : "/fatwas";
}

async function FatwaBrowser({ searchParams }) {
  await connection();

  const locale = await getLocale();
  const params = await searchParams;

  const slug = String(first(params.category) || "");
  const q = String(first(params.q) || "").slice(0, 100);

  const requestedPage = Math.min(
    Math.max(Number.parseInt(String(first(params.page) || "1"), 10) || 1, 1),
    100000,
  );

  await connectDB();

  const categories = await Category.find().sort({ nameOromo: 1 }).lean();

  const current = categories.find((c) => c.slug === slug);

  // Build database filter
  const filter = { status: "Published" };

  if (slug) {
    if (current) {
      filter.category = current._id;
    } else {
      // Invalid category should not show all fatwas
      filter._id = { $exists: false };
    }
  }

  const search = buildSearchFilter(q);
  if (search) Object.assign(filter, search);

  const total = await Fatwa.countDocuments(filter);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const page = Math.min(requestedPage, totalPages);

  const fatwas = await Fatwa.find(filter)
    .sort({ number: -1 })
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .select("number slug questionOromo titleArabic category")
    .lean();

  const names = Object.fromEntries(
    categories.map((c) => [
      String(c._id),
      locale === "ar"
        ? c.nameArabic || translatedCategory(locale, c.slug, c.nameOromo)
        : c.nameOromo,
    ]),
  );

  const activeCategory = current
    ? names[String(current._id)]
    : translate(locale, "fatwas.allCategories", "Fatwaalee Hunda");

  return (
    <div className="space-y-6 sm:space-y-8">
      <JsonLd
        data={createBreadcrumbSchema([
          { name: "Fuula jalqabaa", path: "/" },
          { name: "Fatwaalee", path: "/fatwas" },
        ])}
      />
      <section className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            {translate(locale, "fatwas.heading", "Fatwaalee")}
          </h1>

          <form
            action="/fatwas"
            method="get"
            role="search"
            className="flex min-w-0 flex-1 gap-2 sm:max-w-xl"
          >
            <div className="relative min-w-0 flex-1">
              <svg
                className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted ${
                  locale === "ar" ? "right-3" : "left-3"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                type="search"
                name="q"
                defaultValue={q}
                maxLength={100}
                aria-label={translate(
                  locale,
                  "fatwas.searchLabel",
                  "Fatwaalee barbaadi",
                )}
                placeholder={translate(
                  locale,
                  "fatwas.searchPlaceholder",
                  "lakkoofsa, jecha ykn gaafii seeraan qubeessi",
                )}
                className={`w-full rounded-xl border border-line bg-surface py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 ${
                  locale === "ar" ? "pr-10 pl-4" : "pl-10 pr-4"
                }`}
              />
            </div>

            {current && (
              <input type="hidden" name="category" value={current.slug} />
            )}

            <button
              type="submit"
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong"
            >
              {translate(locale, "fatwas.search", "Barbaadi")}
            </button>
          </form>
        </div>
      </section>

      <nav
        className="flex gap-2 overflow-x-auto pb-1"
        aria-label={translate(
          locale,
          "fatwas.categoryFilter",
          "Ramaddii Fatwaalee",
        )}
      >
        <Link
          href={listLink("", q)}
          aria-current={!current ? "page" : undefined}
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
            !current
              ? "border-primary bg-primary text-white"
              : "border-line bg-surface text-ink hover:border-primary hover:text-primary"
          }`}
        >
          {translate(locale, "fatwas.allCategories", "Fatwaalee Hunda")}
        </Link>

        {categories.map((c) => {
          const active = current?.slug === c.slug;
          const categoryName =
            locale === "ar"
              ? c.nameArabic || translatedCategory(locale, c.slug, c.nameOromo)
              : c.nameOromo;

          return (
            <Link
              key={c.slug}
              href={listLink(c.slug, q)}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-surface text-ink hover:border-primary hover:text-primary"
              }`}
            >
              {categoryName}
            </Link>
          );
        })}
      </nav>

      {/* Fatwa list heading */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="mt-1 text-2xl font-bold text-primary">
              {activeCategory}
            </h2>

            <p className="mt-1 text-sm text-muted">
              {total} {translate(locale, "fatwas.count", "Fatwaa")}
            </p>
          </div>

          {current && (
            <Link
              href={listLink("", q)}
              className="text-sm font-semibold text-primary hover:underline"
            >
              {translate(locale, "fatwas.showAll", "hundaa laali")}
            </Link>
          )}
        </div>

        {q && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-green-50 p-4 text-sm text-primary-strong">
            <p>
              {locale === "ar" ? (
                <>
                  {translate(locale, "fatwas.searchFor", "Jecha")}{" "}
                  <strong>“{q}”</strong>
                </>
              ) : (
                <>
                  Jecha <strong>“{q}”</strong> kanaaf barbaaddee
                </>
              )}
            </p>

            <Link
              href={listLink(current?.slug, "")}
              className="font-semibold text-primary underline"
            >
              {translate(locale, "fatwas.clear", "haqi")}
            </Link>
          </div>
        )}

        {/* Empty state */}
        {fatwas.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface px-5 py-14 text-center">
            <div className="text-5xl">📖</div>

            <h3 className="mt-4 text-lg font-bold text-ink">
              {translate(locale, "fatwas.none", "Fatwaa hin argamne")}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              {q
                ? translate(
                    locale,
                    "fatwas.noMatch",
                    "We couldn't find any fatwas matching your search. Try another keyword.",
                  )
                : translate(
                    locale,
                    "fatwas.noCategory",
                    "There are no published fatwas in this category yet. Please check back later.",
                  )}
            </p>

            <Link
              href="/fatwas"
              className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong"
            >
              {translate(locale, "fatwas.browseAll", "Fatwaa Hunda Laali")}
            </Link>
          </div>
        ) : (
          /* Fatwa cards */
          <div className="grid gap-4">
            {fatwas.map((f) => (
              <Link
                key={String(f._id)}
                href={`/fatwas/${f.slug}`}
                className="group block rounded-2xl border border-line bg-surface p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md sm:p-5"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-lg font-bold tabular-nums text-primary transition group-hover:bg-primary group-hover:text-white">
                    {f.number}
                  </div>

                  <div className="min-w-0 flex-1">
                    {f.category && names[String(f.category)] && (
                      <span className="inline-block rounded-full bg-[#f8f2df] px-3 py-1 text-xs font-semibold text-[#987522]">
                        {names[String(f.category)]}
                      </span>
                    )}

                    <p className="mt-3 whitespace-pre-line text-base font-semibold leading-7 text-ink transition group-hover:text-primary sm:text-lg">
                      <span
                        lang={locale === "ar" && f.titleArabic ? "ar" : "om"}
                        dir="auto"
                      >
                        {locale === "ar" && f.titleArabic
                          ? f.titleArabic
                          : f.questionOromo}
                      </span>
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-muted">
                        {translate(locale, "fatwas.number", "Fatwaa")} #{f.number}
                      </span>

                      <span className="text-sm font-semibold text-primary transition group-hover:translate-x-1">
                        {translate(locale, "fatwas.read", "Fatwaa Dubbisi")}
                        <span className="ms-1" aria-hidden="true">
                          {locale === "ar" ? "←" : "→"}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6"
          aria-label={translate(locale, "fatwas.pages", "Pages")}
        >
          {page > 1 ? (
            <Link
              href={listLink(current?.slug, q, page - 1)}
              className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-primary transition hover:border-primary"
            >
              {locale === "ar" ? "→" : "←"}{" "}
              {translate(locale, "fatwas.previous", "Previous")}
            </Link>
          ) : (
            <span />
          )}

          <span className="text-sm font-medium text-muted">
            {translate(locale, "fatwas.page", "Page")} {page}{" "}
            {translate(locale, "fatwas.of", "of")} {totalPages}
          </span>

          {page < totalPages ? (
            <Link
              href={listLink(current?.slug, q, page + 1)}
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-strong"
            >
              {translate(locale, "fatwas.next", "Next")}{" "}
              {locale === "ar" ? "←" : "→"}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}

export default async function FatwaListPage({ searchParams }) {
  const locale = await getLocale();

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:py-12">
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-gray-500">
            {translate(locale, "fatwas.loading", "Loading fatwas...")}
          </div>
        }
      >
        <FatwaBrowser searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
