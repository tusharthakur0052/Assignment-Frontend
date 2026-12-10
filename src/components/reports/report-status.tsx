import type { ReportStatus } from '@/types/report.types';

const STATUS_STYLES: Record<
  ReportStatus,
  { badge: string; dot: string; label: string }
> = {
  PENDING: {
    badge:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    dot: 'bg-amber-500',
    label: 'Pending',
  },
  PROCESSING: {
    badge:
      'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    dot: 'bg-blue-500 animate-pulse',
    label: 'Processing',
  },
  COMPLETED: {
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    label: 'Completed',
  },
  FAILED: {
    badge: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300',
    dot: 'bg-red-500',
    label: 'Failed',
  },
};

export function ReportStatusBadge({
  status,
  errorMessage,
}: {
  status: ReportStatus;
  errorMessage?: string | null;
}) {
  const style = STATUS_STYLES[status];

  return (
    <div className="inline-flex flex-col gap-1">
      <span
        className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${style.badge}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        {style.label}
      </span>
      {status === 'FAILED' && errorMessage && (
        <span
          title={errorMessage}
          className="max-w-xs truncate text-xs text-red-600 dark:text-red-400"
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
}
