import type { BookStatus } from "@/lib/client/books";
import { statusOptions } from "@/lib/client/books";

export type AddBookValues = {
  title: string;
  author: string;
  status: BookStatus;
};

type AddBookRowProps = {
  values: AddBookValues;
  errors?: Partial<Record<keyof AddBookValues, string>>;
  isSubmitting?: boolean;
  onValueChange: (field: keyof AddBookValues, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export function AddBookRow({
  values,
  errors,
  isSubmitting = false,
  onValueChange,
  onSubmit,
}: AddBookRowProps) {
  return (
    <section className="reveal reveal-delay-1 panel p-4 md:p-6">
      <h2 className="display-type text-3xl tracking-[-0.02em] md:text-4xl">
        Add book
      </h2>
      <p className="mt-1 text-sm text-[color:var(--muted)]">
        Enter title, author, and current status. It saves instantly to your local
        Shelf.
      </p>

      <form
        onSubmit={onSubmit}
        className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[1.2fr_1fr_auto_auto]"
        data-testid="add-book-form"
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
            Title
          </span>
          <input
            data-testid="add-book-title"
            value={values.title}
            onChange={(event) => onValueChange("title", event.target.value)}
            placeholder="The Left Hand of Darkness"
            className="focus-ring h-11 rounded-[var(--radius-md)] border border-[color:var(--rule)] bg-[color:var(--paper)] px-3 text-sm text-[color:var(--ink)] placeholder:text-[color:var(--muted)]"
            maxLength={120}
          />
          {errors?.title ? (
            <span
              className="text-xs text-[color:var(--danger)]"
              data-testid="add-book-title-error"
            >
              {errors.title}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
            Author
          </span>
          <input
            data-testid="add-book-author"
            value={values.author}
            onChange={(event) => onValueChange("author", event.target.value)}
            placeholder="Ursula K. Le Guin"
            className="focus-ring h-11 rounded-[var(--radius-md)] border border-[color:var(--rule)] bg-[color:var(--paper)] px-3 text-sm text-[color:var(--ink)] placeholder:text-[color:var(--muted)]"
            maxLength={100}
          />
          {errors?.author ? (
            <span
              className="text-xs text-[color:var(--danger)]"
              data-testid="add-book-author-error"
            >
              {errors.author}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
            Status
          </span>
          <select
            data-testid="add-book-status"
            value={values.status}
            onChange={(event) => onValueChange("status", event.target.value)}
            className="focus-ring h-11 rounded-[var(--radius-md)] border border-[color:var(--rule)] bg-[color:var(--paper)] px-3 text-sm text-[color:var(--ink)]"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors?.status ? (
            <span
              className="text-xs text-[color:var(--danger)]"
              data-testid="add-book-status-error"
            >
              {errors.status}
            </span>
          ) : null}
        </label>

        <div className="flex items-end">
          <button
            type="submit"
            data-testid="add-book-submit"
            disabled={isSubmitting}
            className="focus-ring h-11 w-full rounded-[var(--radius-md)] border border-[color:var(--accent)] bg-[color:var(--accent)] px-4 text-sm font-semibold uppercase tracking-[0.08em] text-[color:var(--accent-ink)] transition duration-200 hover:translate-y-[-1px] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Adding..." : "Add"}
          </button>
        </div>
      </form>
    </section>
  );
}