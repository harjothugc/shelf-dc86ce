export type BookStatus = "reading" | "done" | "queued";
export type StatusFilter = "all" | BookStatus;

export type Book = {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  createdAt: string;
};

export const statusLabelMap: Record<BookStatus, string> = {
  reading: "Reading",
  done: "Done",
  queued: "Queued",
};

export const statusOptions: Array<{ value: BookStatus; label: string }> = [
  { value: "reading", label: "Reading" },
  { value: "done", label: "Done" },
  { value: "queued", label: "Queued" },
];

export const statusFilterOptions: Array<{ value: StatusFilter; label: string }> =
  [{ value: "all", label: "All" }, ...statusOptions];

export function createBook(input: {
  title: string;
  author: string;
  status: BookStatus;
}): Book {
  return {
    id: `book_${crypto.randomUUID()}`,
    title: input.title.trim(),
    author: input.author.trim(),
    status: input.status,
    createdAt: new Date().toISOString(),
  };
}

export function filterBooks(
  books: Book[],
  query: string,
  statusFilter: StatusFilter
): Book[] {
  const normalizedQuery = query.trim().toLowerCase();

  return books.filter((book) => {
    const matchesStatus = statusFilter === "all" || book.status === statusFilter;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });
}

export function countByStatus(books: Book[]) {
  return books.reduce(
    (acc, book) => {
      acc[book.status] += 1;
      return acc;
    },
    { reading: 0, done: 0, queued: 0 }
  );
}