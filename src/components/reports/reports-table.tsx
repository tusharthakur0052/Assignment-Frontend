'use client';

import { ReportStatusBadge } from '@/components/reports/report-status';
import { getReportDownloadUrl } from '@/services/reports-api';
import type {
  ReportFormat,
  ReportItem,
  ReportStatus,
} from '@/types/report.types';

interface ReportsTableProps {
  reports: ReportItem[];
  loading: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  total: number;
  statusFilter: ReportStatus | '';
  formatFilter: ReportFormat | '';
  hasActiveJobs: boolean;
  onStatusFilterChange: (status: ReportStatus | '') => void;
  onFormatFilterChange: (format: ReportFormat | '') => void;
  onPageChange: (page: number) => void;
  onRefresh: () => void;
}

export function ReportsTable({
  reports,
  loading,
  error,
  page,
  totalPages,
  total,
  statusFilter,
  formatFilter,
  hasActiveJobs,
  onStatusFilterChange,
  onFormatFilterChange,
  onPageChange,
  onRefresh,
}: ReportsTableProps) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Requested Reports
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {total} total {total === 1 ? 'report' : 'reports'}
            {hasActiveJobs ? ' · Auto-refreshing active jobs' : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) =>
              onStatusFilterChange(e.target.value as ReportStatus | '')
            }
            className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="PROCESSING">Processing</option>
            <option value="COMPLETED">Completed</option>
            <option value="FAILED">Failed</option>
          </select>

          <select
            aria-label="Filter by format"
            value={formatFilter}
            onChange={(e) =>
              onFormatFilterChange(e.target.value as ReportFormat | '')
            }
            className="rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          >
            <option value="">All Formats</option>
            <option value="CSV">CSV</option>
            <option value="PDF">PDF</option>
          </select>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="m-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
          {error}
        </div>
      )}

      {loading && reports.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Loading reports...
        </div>
      ) : reports.length === 0 ? (
        <div className="px-6 py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
          No reports found. Submit the form above to generate your first report.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-400">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Format</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Storage</th>
                <th className="px-6 py-3 font-medium">Requested</th>
                <th className="px-6 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {reports.map((report) => {
                const isReady = report.status === 'COMPLETED';
                return (
                  <tr
                    key={report.id}
                    className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40"
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {report.name}
                      </div>
                      <div className="font-mono text-xs text-zinc-400">
                        {report.id.slice(0, 8)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded border border-zinc-300 px-2 py-0.5 font-mono text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                        {report.format}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <ReportStatusBadge
                        status={report.status}
                        errorMessage={report.errorMessage}
                      />
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-500 dark:text-zinc-400">
                      {report.storageType}
                    </td>
                    <td className="px-6 py-4 text-xs text-zinc-500 dark:text-zinc-400">
                      {new Date(report.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {isReady ? (
                        <a
                          href={getReportDownloadUrl(report.id)}
                          download={report.fileName ?? undefined}
                          className="inline-flex items-center rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                        >
                          Download
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex cursor-not-allowed items-center rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-400 dark:border-zinc-800 dark:text-zinc-600"
                        >
                          Download
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-zinc-200 px-6 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="rounded border border-zinc-300 px-2.5 py-1 disabled:opacity-40 dark:border-zinc-700"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="rounded border border-zinc-300 px-2.5 py-1 disabled:opacity-40 dark:border-zinc-700"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
