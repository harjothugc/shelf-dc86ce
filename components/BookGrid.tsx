import type { Book } from "@/lib/client/books";
import { BookCard } from "@/components/BookCard";

type BookGridProps = {
  books: Book[];
  deletingId?: string | null;
  onDelete: (bookId: string) => void;
};

export function BookGrid({ books, deletingId, onDelete }: BookGridProps) {
  if (books.length === 0) {
    return (
      <section
        className="reveal reveal-delay-3 panel mt-6 p-8 text-center"
        data-testid="books-empty"
        aria-live="polite"
      >
        <p className="display-type text-4xl">No books found</p>
        <p className="mt-2 text-[color:var(--muted)]">
          Try another filter or add your next read to fill your Shelf.
        </p>
      </section>
    );
  }

  return (
    <section
      className="reveal reveal-delay-3 mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-2 xl:grid-cols-3"
      data-testid="books-grid"
      aria-live="polite"
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={onDelete}
          isDeleting={deletingId === book.id}
        />
      ))}
    </section>
  );
}