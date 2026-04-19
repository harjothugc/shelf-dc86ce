import type { BookStatus } from "@/lib/client/books";
import { statusLabelMap } from "@/lib/client/books";

type StatusPillProps = {
  status: BookStatus;
  testId?: string;
};

export function StatusPill({ status, testId }: StatusPillProps) {
  return (
    <span
      className={`status-pill status-pill--${status}`}
      data-testid={testId ?? `status-pill-${status}`}
    >
      {statusLabelMap[status]}
    </span>
  );
}