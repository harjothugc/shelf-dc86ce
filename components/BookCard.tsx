import type { Book } from "@/lib/client/books";
import { Trash2 } from "lucide-react";
import { StatusPill } from "@/components/StatusPill";

type BookCardProps = {
  book: Book;
  isDeleting?: boolean;
  onDelete: (bookId: string) => void;
};

export function BookCard({ book, onDelete, isDeleting = false }: BookCardProps) {
  return (
    <article
      className="panel flex h-full flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[color:var(--accent)]"
      data-testid={`book-card-${book.id}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <StatusPill status={book.status} testId={`book-status-${book.id}`} />
          <p className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">
            {new Date(book.createdAt).toLocaleDateString()}
          </p>
        </div>

        <h3 className="mt-4 text-xl font-semibold leading-tight text-[color:var(--ink)]">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-[color:var(--muted)]">{book.author}</p>
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() => onDelete(book.id)}
          data-testid={`delete-book-${book.id}`}
          disabled={isDeleting}
          className="focus-ring inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[color:var(--rule)] bg-[color:var(--paper)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[color:var(--ink)] transition duration-200 hover:border-[color:var(--danger)] hover:text-[color:var(--danger)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 size={14} />
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}