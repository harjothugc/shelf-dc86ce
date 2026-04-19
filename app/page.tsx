"use client";

import { FormEvent, useEffect, useMemo, useState, useTransition } from "react";

type BookStatus = "reading" | "done" | "queued";

type Book = {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  createdAt: number;
};

const STORAGE_KEY = "shelf.books.v1";

const STATUS_OPTIONS: { value: BookStatus; label: string }[] = [
  { value: "reading", label: "Reading" },
  { value: "done", label: "Done" },
  { value: "queued", label: "Queued" },
];

const FILTER_OPTIONS: ({ value: "all"; label: string } | { value: BookStatus; label: string })[] = [
  { value: "all", label: "All" },
  { value: "reading", label: "Reading" },
  { value: "done", label: "Done" },
  { value: "queued", label: "Queued" },
];

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function statusClasses(status: BookStatus) {
  if (status === "reading") {
    return "border-cyan-400/45 bg-cyan-400/10 text-cyan-200 shadow-[0_0_24px_-10px_rgba(34,211,238,0.9)]";
  }
  if (status === "done") {
    return "border-emerald-400/45 bg-emerald-400/10 text-emerald-200 shadow-[0_0_24px_-10px_rgba(52,211,153,0.9)]";
  }
  return "border-fuchsia-400/45 bg-fuchsia-400/10 text-fuchsia-200 shadow-[0_0_24px_-10px_rgba(232,121,249,0.9)]";
}

export default function Page() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<BookStatus>("queued");
  const [filter, setFilter] = useState<"all" | BookStatus>("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setBooks([]);
      } else {
        const parsed = JSON.parse(raw) as Book[];
        if (Array.isArray(parsed)) {
          setBooks(
            parsed.filter(
              (book) =>
                book &&
                typeof book.id === "string" &&
                typeof book.title === "string" &&
                typeof book.author === "string" &&
                (book.status === "reading" || book.status === "done" || book.status === "queued")
            )
          );
        }
      }
    } catch {
      setError("Could not load your saved shelf. You can still add books now.");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      setError("Changes could not be saved to local storage.");
    }
  }, [books, hydrated]);

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return books
      .filter((book) => (filter === "all" ? true : book.status === filter))
      .filter((book) => {
        if (!query) return true;
        return book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query);
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [books, filter, search]);

  const counts = useMemo(() => {
    return {
      all: books.length,
      reading: books.filter((b) => b.status === "reading").length,
      done: books.filter((b) => b.status === "done").length,
      queued: books.filter((b) => b.status === "queued").length,
    };
  }, [books]);

  function handleAddBook(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const cleanTitle = title.trim();
    const cleanAuthor = author.trim();

    if (!cleanTitle || !cleanAuthor) {
      setError("Please enter both a title and an author before adding.");
      return;
    }

    startTransition(() => {
      const newBook: Book = {
        id: createId(),
        title: cleanTitle,
        author: cleanAuthor,
        status,
        createdAt: Date.now(),
      };
      setBooks((prev) => [newBook, ...prev]);
      setTitle("");
      setAuthor("");
      setStatus("queued");
      setNotice(`Added “${cleanTitle}” to your shelf.`);
    });
  }

  function handleDelete(id: string, bookTitle: string) {
    setError("");
    setNotice("");
    startTransition(() => {
      setBooks((prev) => prev.filter((book) => book.id !== id));
      setNotice(`Deleted “${bookTitle}”.`);
    });
  }

  return (
    <main className="min-h-screen bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_85%_20%,rgba(168,85,247,0.15),transparent_40%),radial-gradient(circle_at_50%_100%,rgba(16,185,129,0.1),transparent_50%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-10">
        <header className="mb-8 flex items-end justify-between border-b border-[color:var(--rule)]/70 pb-5">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[color:var(--accent)]/80">Personal Reading Grid</p>
            <h1
              className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,7vw,5rem)] leading-[0.9] tracking-[-0.02em] text-white"
              data-testid="app-title"
            >
              SHELF
            </h1>
          </div>
          <div className="hidden rounded-md border border-cyan-300/30 bg-cyan-300/5 px-3 py-2 text-right text-xs text-cyan-100/90 shadow-[0_0_30px_-18px_rgba(34,211,238,1)] sm:block">
            <p>{counts.reading} reading</p>
            <p>{counts.done} done</p>
            <p>{counts.queued} queued</p>
          </div>
        </header>

        <section className="mb-8 rounded-xl border border-[color:var(--rule)]/80 bg-[color:var(--surface)]/70 p-4 backdrop-blur-sm sm:p-5">
          <form onSubmit={handleAddBook} className="grid gap-3 lg:grid-cols-[1.4fr_1.2fr_170px_120px]">
            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Title</span>
              <input
                data-testid="book-title-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="The Left Hand of Darkness"
                className="w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                maxLength={120}
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Author</span>
              <input
                data-testid="book-author-input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ursula K. Le Guin"
                className="w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40"
                maxLength={100}
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</span>
              <select
                data-testid="book-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as BookStatus)}
                className="w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-[0.68rem] text-sm text-slate-100 outline-none transition focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="space-y-1">
              <span className="invisible text-xs uppercase tracking-[0.2em]">action</span>
              <button
                data-testid="add-book-button"
                type="submit"
                disabled={isPending}
                className="w-full rounded-md border border-cyan-300/50 bg-cyan-300/10 px-3 py-2.5 text-sm font-medium text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "Adding..." : "Add book"}
              </button>
            </div>
          </form>
        </section>

        <section className="mb-6 grid gap-3 rounded-xl border border-[color:var(--rule)]/80 bg-[color:var(--surface)]/60 p-4 backdrop-blur-sm md:grid-cols-[1fr_auto]">
          <label className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Search title or author</span>
            <input
              data-testid="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your shelf..."
              className="w-full rounded-md border border-slate-700 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none transition focus-visible:border-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300/40"
            />
          </label>

          <div className="flex flex-wrap items-end gap-2 md:justify-end">
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.value;
              const count = counts[option.value];
              return (
                <button
                  key={option.value}
                  type="button"
                  data-testid={`status-filter-${option.value}`}
                  onClick={() => setFilter(option.value)}
                  className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.16em] transition ${
                    isActive
                      ? "border-cyan-300/60 bg-cyan-300/15 text-cyan-100 shadow-[0_0_28px_-14px_rgba(34,211,238,0.95)]"
                      : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {option.label} <span className="ml-1 opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
        </section>

        {error ? (
          <div
            data-testid="error"
            role="alert"
            className="mb-5 rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-100"
          >
            {error}
          </div>
        ) : null}

        <div data-testid="result" aria-live="polite" className="mb-3 min-h-6 text-sm text-slate-300">
          {notice}
        </div>

        {!hydrated ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-testid="books-grid-loading">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-36 animate-pulse rounded-xl border border-slate-800 bg-slate-900/70" />
            ))}
          </div>
        ) : filteredBooks.length === 0 ? (
          <div
            data-testid="empty-state"
            className="rounded-xl border border-dashed border-slate-700 bg-slate-900/30 p-8 text-center text-slate-300"
          >
            {books.length === 0
              ? "Your shelf is empty. Add your first book above."
              : "No books match this search and filter combo."}
          </div>
        ) : (
          <section
            data-testid="books-grid"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                data-testid={`book-card-${book.id}`}
                className="group relative overflow-hidden rounded-xl border border-slate-800 bg-[linear-gradient(160deg,rgba(15,23,42,0.9),rgba(2,6,23,0.92))] p-4 transition hover:-translate-y-0.5 hover:border-cyan-300/35"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] ${statusClasses(book.status)}`}>
                    {book.status}
                  </span>
                  <button
                    type="button"
                    data-testid={`delete-book-${book.id}`}
                    onClick={() => handleDelete(book.id, book.title)}
                    disabled={isPending}
                    className="rounded-md border border-rose-400/35 px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-rose-100 transition hover:bg-rose-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Delete
                  </button>
                </div>

                <h2 className="mb-2 line-clamp-2 text-lg font-semibold leading-tight text-slate-100">{book.title}</h2>
                <p className="text-sm text-slate-400">{book.author}</p>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}