type ShelfHeaderProps = {
  totalBooks: number;
  readingCount: number;
  doneCount: number;
  queuedCount: number;
};

export function ShelfHeader({
  totalBooks,
  readingCount,
  doneCount,
  queuedCount,
}: ShelfHeaderProps) {
  return (
    <header className="reveal border-b rule pb-8 md:pb-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
            Personal Reading Command Deck
          </p>
          <h1 className="display-type text-[clamp(3rem,9vw,7.2rem)] text-[color:var(--ink)]">
            Shelf
          </h1>
          <p className="mt-3 max-w-xl text-[15px] text-[color:var(--muted)] md:text-[17px]">
            Build your private reading queue, track progress, and keep your next
            great book one glance away.
          </p>
        </div>

        <div
          className="panel grid w-full max-w-md grid-cols-2 gap-3 p-4 md:grid-cols-4"
          data-testid="book-stats"
          aria-live="polite"
        >
          <Stat label="Total" value={totalBooks} />
          <Stat label="Reading" value={readingCount} />
          <Stat label="Done" value={doneCount} />
          <Stat label="Queued" value={queuedCount} />
        </div>
      </div>
    </header>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-[color:var(--rule)] bg-[color:var(--paper)]/45 px-3 py-2 text-center">
      <p className="text-[10px] uppercase tracking-[0.16em] text-[color:var(--muted)]">
        {label}
      </p>
      <p className="display-type mt-1 text-2xl">{value}</p>
    </div>
  );
}