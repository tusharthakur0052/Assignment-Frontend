'use client';

import { ReportForm } from '@/components/reports/report-form';
import { ReportsTable } from '@/components/reports/reports-table';
import { useReports } from '@/hooks/use-reports';

export function ReportsDashboard() {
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
    <main className="min-h-screen w-full bg-zinc-50 px-4 py-6 text-zinc-900 sm:px-6 lg:px-8 lg:py-8 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="w-full space-y-6">
        <header>
          <h1 className="text-2xl font-bold tracking-tight">
            Reports Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Request CSV or PDF reports, monitor background jobs, and download
            completed files.
          </p>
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
