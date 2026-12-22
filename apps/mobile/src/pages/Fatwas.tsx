import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getCategories, getFatwas } from "../services/api";
import type { Category, Fatwa, Pagination } from "../services/api";

function Fatwas() {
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    setError("");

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
        setError("Fatwaalee fe'uun hin danda'amne.");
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
          <h1>Fatwaalee</h1>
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
                placeholder="fatwaa lakkoofsaan ykn jechaan barbaadi"
                aria-label="Search Fatwas"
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
            Fatwaalee Hunda
          </button>

          {categories.map((category) => (
            <button
              key={category._id}
              type="button"
              className={`fatwas-category-button ${
                selectedCategory === category.slug ? "active" : ""
              }`}
              onClick={() => changeCategory(category.slug)}
            >
              {category.nameOromo}
            </button>
          ))}
        </section>

        {/* Results */}
        <section>
          <div className="fatwas-results-heading">
            <div>
              <h2>
                {categories.find(
                  (category) => category.slug === selectedCategory,
                )?.nameOromo || "Fatwaalee Hunda"}
              </h2>

              {!loading && !error && (
                <p className="fatwas-count">{pagination.total} Fatwaa</p>
              )}
            </div>

            {selectedCategory && (
              <button
                type="button"
                className="fatwas-clear-filter"
                onClick={() => changeCategory("")}
              >
                hundaa laali
              </button>
            )}
          </div>

          {/* Search information */}
          {search && (
            <div className="fatwas-search-info">
              <p>
                Jecha <strong>“{search}”</strong> kanaaf barbaaddee
              </p>

              <button type="button" onClick={clearSearch}>
                haqi
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="fatwas-message">Fatwaalee fe'aa jira...</div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="fatwas-message" role="alert">
              {error}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && fatwas.length === 0 && (
            <div className="fatwas-message">
              <div className="fatwas-empty-icon">📖</div>

              <h3>Fatwaa hin argamne</h3>

              <p>
                {search
                  ? "Jecha biraa yaali. Fatwaan barbaadde hin argamne."
                  : "Ramaddii kana keessatti ammaaf Fatwaan hin jiru."}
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
                Fatwaa Hunda Laali
              </Link>
            </div>
          )}

          {/* Fatwa cards */}
          {!loading && !error && fatwas.length > 0 && (
            <div className="fatwas-list">
              {fatwas.map((fatwa) => (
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
                      {fatwa.category?.nameOromo && (
                        <span className="fatwa-category">
                          {fatwa.category.nameOromo}
                        </span>
                      )}

                      <p className="fatwa-question">{fatwa.questionOromo}</p>

                      <div className="fatwa-card-footer">
                        <span className="fatwa-card-number-label">
                          Fatwaa #{fatwa.number}
                        </span>

                        <span className="fatwa-read-link">
                          Fatwaa Dubbisi →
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
        {!loading && !error && pagination.totalPages > 1 && (
          <nav className="fatwas-pagination" aria-label="Fatwa pages">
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
              Previous
            </button>

            <span>
              Page {pagination.page} of {pagination.totalPages}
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
              Next
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}

export default Fatwas;
