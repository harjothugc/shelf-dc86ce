import type { StatusFilter } from "@/lib/client/books";
import { statusFilterOptions } from "@/lib/client/books";
import { Search } from "lucide-react";

type SearchAndFilterBarProps = {
  query: string;
  statusFilter: StatusFilter;
  onQueryChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
};

export function SearchAndFilterBar({
  query,
  statusFilter,
  onQueryChange,
  onStatusFilterChange,
}: SearchAndFilterBarProps) {
  return (
    <section className="reveal reveal-delay-2 mt-8 flex flex-col gap-3 md:mt-10">
      <div className="panel flex items-center gap-3 px-4 py-3 md:px-5">
        <Search size={18} className="text-[color:var(--muted)]" />
        <label className="w-full">
          <span className="sr-only">Search books by title or author</span>
          <input
            data-testid="book-search-input"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search by title or author"
            className="focus-ring w-full bg-transparent text-sm text-[color:var(--ink)] placeholder:text-[color:var(--muted)]"
          />
        </label>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter books by status"
      >
        {statusFilterOptions.map((option) => {
          const selected = option.value === statusFilter;
          return (
            <button
              key={option.value}
              type="button"
              data-testid={`filter-status-${option.value}`}
              onClick={() => onStatusFilterChange(option.value)}
              className={`focus-ring rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.11em] transition duration-200 ${
                selected
                  ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-[var(--shadow-glow)]"
                  : "border-[color:var(--rule)] bg-[color:var(--paper-elevated)] text-[color:var(--muted)] hover:border-[color:var(--accent)] hover:text-[color:var(--ink)]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}