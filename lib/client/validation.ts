import type { BookStatus } from "@/lib/client/books";

export type DraftBookInput = {
  title: string;
  author: string;
  status: BookStatus;
};

export function validateBookInput(input: DraftBookInput) {
  const errors: Partial<Record<keyof DraftBookInput, string>> = {};

  if (!input.title.trim()) {
    errors.title = "Please enter a book title.";
  } else if (input.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters.";
  }

  if (!input.author.trim()) {
    errors.author = "Please enter an author name.";
  } else if (input.author.trim().length < 2) {
    errors.author = "Author name must be at least 2 characters.";
  }

  if (!["reading", "done", "queued"].includes(input.status)) {
    errors.status = "Choose a valid status.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}