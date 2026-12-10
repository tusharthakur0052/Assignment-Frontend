'use client';

import Link from 'next/link';
import { ReportForm } from '@/components/reports/report-form';
import { ReportsTable } from '@/components/reports/reports-table';
import { useReports } from '@/hooks/use-reports';

export default function ReportsPage() {
  const {
    reports,
    page,
    totalPages,
    total,
    statusFilter,
    formatFilter,
    loading,
    submitting,
    error,
    hasActiveJobs,
    setPage,
    updateStatusFilter,
    updateFormatFilter,
    refresh,
    submitReport,
  } = useReports();

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 sm:px-6 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Reports Dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Request CSV or PDF reports, monitor background jobs, and download
              completed files.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            System Health
          </Link>
        </header>

        <ReportForm submitting={submitting} onSubmit={submitReport} />

        <ReportsTable
          reports={reports}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          total={total}
          statusFilter={statusFilter}
          formatFilter={formatFilter}
          hasActiveJobs={hasActiveJobs}
          onStatusFilterChange={updateStatusFilter}
          onFormatFilterChange={updateFormatFilter}
          onPageChange={setPage}
          onRefresh={() => void refresh()}
        />
      </div>
    </main>
  );
}
