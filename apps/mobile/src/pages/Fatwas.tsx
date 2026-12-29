import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories, getFatwas } from "../services/api";
import type { Category, Fatwa, Pagination } from "../services/api";
import {
  useLanguage,
  type TranslationKey,
} from "../context/LanguageContext";

const categoryTranslationKeys: Partial<Record<string, TranslationKey>> = {
  ibadaa: "categoryWorship",
  ibaadaa: "categoryWorship",
  maatii: "categoryFamily",
  muamalaa: "categoryTransactions",
  muaamalaa: "categoryTransactions",
};

function Fatwas() {
  const { language, t } = useLanguage();
  const [fatwas, setFatwas] = useState<Fatwa[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "";
  const selectedCategoryData = categories.find(
    (category) => category.slug === selectedCategory,
  );
  const getCategoryLabel = (
    category: Pick<Category, "slug" | "nameOromo" | "nameArabic">,
  ) => {
    const translationKey = categoryTranslationKeys[category.slug.toLowerCase()];
    const arabicName =
      category.nameArabic || (translationKey ? t(translationKey) : undefined);
    const isArabicName = language === "arabic" && Boolean(arabicName);

    return {
      name:
        language === "arabic"
          ? arabicName || category.nameOromo
          : category.nameOromo,
      dir: language === "arabic" && !isArabicName ? "ltr" : undefined,
      lang: isArabicName ? "ar" : "om",
    };
  };
  const selectedCategoryLabel = selectedCategoryData
    ? getCategoryLabel(selectedCategoryData)
    : undefined;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load categories
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => {
        console.error("Could not load categories:", err);
      });
  }, []);

  // Load Fatwas
  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(false);

    getFatwas(pagination.page, pagination.limit, selectedCategory, search)
      .then((data) => {
        if (cancelled) return;

        setFatwas(data.fatwas);
        setPagination((previous) => ({
          ...previous,
          ...data.pagination,
        }));
      })
      .catch((err) => {
        if (cancelled) return;

        console.error("Could not load Fatwas:", err);
        setError(true);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pagination.page, pagination.limit, selectedCategory, search]);

  function changeCategory(slug: string) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (slug) {
        next.set("category", slug);
      } else {
        next.delete("category");
      }
      return next;
    });
    setPagination((previous) => ({
      ...previous,
      page: 1,
    }));
  }

  function clearSearch() {
    setSearch("");
    setPagination((previous) => ({
      ...previous,
      page: 1,
    }));
  }

  return (
    <main className="fatwas-page">
      <div className="fatwas-container">
        {/* Page heading */}
        <section className="fatwas-hero">
          <h1>{t("fatwas")}</h1>
          <form
            className="fatwas-search-form"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              setPagination((previous) => ({
                ...previous,
                page: 1,
              }));
            }}
          >
            <div className="fatwas-search-field">
              <svg
                className="fatwas-search-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                className="fatwas-search"
                type="search"
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchFatwas")}
                maxLength={100}
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPagination((previous) => ({
                    ...previous,
                    page: 1,
                  }));
                }}
              />
            </div>
          </form>
        </section>

        {/* Category cards */}
        <section className="fatwas-categories">
          <button
            type="button"
            className={`fatwas-category-button ${
              selectedCategory === "" ? "active" : ""
            }`}
            onClick={() => changeCategory("")}
          >
            {t("allFatwas")}
          </button>

          {categories.map((category) => {
            const categoryLabel = getCategoryLabel(category);

            return (
              <button
                key={category._id}
                type="button"
                className={`fatwas-category-button ${
                  selectedCategory === category.slug ? "active" : ""
                }`}
                onClick={() => changeCategory(category.slug)}
                dir={categoryLabel.dir}
                lang={categoryLabel.lang}
              >
                {categoryLabel.name}
              </button>
            );
          })}
        </section>

        {/* Results */}
        <section>
          <div className="fatwas-results-heading">
            <div>
              <h2
                dir={selectedCategoryLabel?.dir}
                lang={
                  selectedCategoryLabel?.lang ??
                  (language === "arabic" ? "ar" : "om")
                }
              >
                {selectedCategoryLabel?.name ?? t("allFatwas")}
              </h2>

              {!loading && !error && (
                <p className="fatwas-count">
                  {pagination.total} {t("fatwaCount")}
                </p>
              )}
            </div>

            {selectedCategory && (
              <button
                type="button"
                className="fatwas-clear-filter"
                onClick={() => changeCategory("")}
              >
                {t("showAll")}
              </button>
            )}
          </div>

          {/* Search information */}
          {search && (
            <div className="fatwas-search-info">
              <p>
                {t("searchFor")} <strong>“{search}”</strong>
              </p>

              <button type="button" onClick={clearSearch}>
                {t("clear")}
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="fatwas-message">{t("loadingFatwas")}</div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="fatwas-message" role="alert">
              {t("loadFatwasError")}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && fatwas.length === 0 && (
            <div className="fatwas-message">
              <div className="fatwas-empty-icon">📖</div>

              <h3>{t("noFatwaFound")}</h3>

              <p>
                {search
                  ? t("tryAnotherSearch")
                  : t("noFatwasInCategory")}
              </p>

              <Link
                to="/fatwas"
                className="fatwas-empty-button"
                onClick={(event) => {
                  event.preventDefault();
                  changeCategory("");
                  clearSearch();
                }}
              >
                {t("viewAllFatwas")}
              </Link>
            </div>
          )}

          {/* Fatwa cards */}
          {!loading && !error && fatwas.length > 0 && (
            <div className="fatwas-list">
              {fatwas.map((fatwa) => {
                const categoryLabel = fatwa.category
                  ? getCategoryLabel(fatwa.category)
                  : undefined;

                return (
                  <Link
                    key={fatwa.slug}
                    to={`/fatwas/${fatwa.slug}`}
                    className="fatwa-card"
                  >
                    <div className="fatwa-card-content">
                      {/* Fatwa number */}
                      {/* Fatwa number */}
                      <div className="fatwa-number">
                        <strong>{fatwa.number}</strong>
                      </div>

                      {/* Fatwa information */}
                      <div className="fatwa-card-info">
                        {fatwa.category?.nameOromo && categoryLabel && (
                          <span
                            className="fatwa-category"
                            dir={categoryLabel.dir}
                            lang={categoryLabel.lang}
                          >
                            {categoryLabel.name}
                          </span>
                        )}

                        <p
                          className="fatwa-question"
                          dir={language === "arabic" ? "ltr" : undefined}
                          lang="om"
                        >
                          {fatwa.questionOromo}
                        </p>

                        <div className="fatwa-card-footer">
                          <span className="fatwa-card-number-label">
                            {t("fatwaNumber").replace(
                              "{number}",
                              String(fatwa.number),
                            )}
                          </span>

                          <span className="fatwa-read-link">
                            {t("readFatwa")} →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Pagination */}
        {!loading && !error && pagination.totalPages > 1 && (
          <nav className="fatwas-pagination" aria-label={t("fatwaPages")}>
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() =>
                setPagination((previous) => ({
                  ...previous,
                  page: previous.page - 1,
                }))
              }
            >
              {t("previous")}
            </button>

            <span>
              {t("page")} {pagination.page} {t("of")}{" "}
              {pagination.totalPages}
            </span>

            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() =>
                setPagination((previous) => ({
                  ...previous,
                  page: previous.page + 1,
                }))
              }
            >
              {t("next")}
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}

export default Fatwas;
