import type { Book } from "@/lib/client/books";

export const SHELF_STORAGE_KEY = "shelf.books.v1";

export function loadBooksFromStorage(): Book[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(SHELF_STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBook);
  } catch {
    return [];
  }
}

export function saveBooksToStorage(books: Book[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SHELF_STORAGE_KEY, JSON.stringify(books));
}

function isBook(value: unknown): value is Book {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.title === "string" &&
    typeof record.author === "string" &&
    (record.status === "reading" ||
      record.status === "done" ||
      record.status === "queued") &&
    typeof record.createdAt === "string"
  );
}