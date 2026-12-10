'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createReport, listReports } from '@/services/reports-api';
import type {
  CreateReportPayload,
  ReportFormat,
  ReportItem,
  ReportStatus,
} from '@/types/report.types';

const POLL_INTERVAL_MS = 2500;

export function useReports(initialLimit = 10) {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState<ReportStatus | ''>('');
  const [formatFilter, setFormatFilter] = useState<ReportFormat | ''>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  const fetchReports = useCallback(
    async (silent = false) => {
      if (!silent) {
        setLoading(true);
      }
      try {
        const result = await listReports({
          page,
          limit: initialLimit,
          status: statusFilter,
          format: formatFilter,
        });
        if (!mountedRef.current) return;
        setReports(result.data);
        setTotal(result.meta.total);
        setTotalPages(result.meta.totalPages);
        setError(null);
      } catch (err) {
        if (!mountedRef.current) return;
        setError(
          err instanceof Error ? err.message : 'Failed to load reports.',
        );
      } finally {
        if (mountedRef.current && !silent) {
          setLoading(false);
        }
      }
    },
    [page, initialLimit, statusFilter, formatFilter],
  );

  useEffect(() => {
    mountedRef.current = true;
    let active = true;

    listReports({
      page,
      limit: initialLimit,
      status: statusFilter,
      format: formatFilter,
    })
      .then((result) => {
        if (!active || !mountedRef.current) return;
        setReports(result.data);
        setTotal(result.meta.total);
        setTotalPages(result.meta.totalPages);
        setError(null);
      })
      .catch((err) => {
        if (!active || !mountedRef.current) return;
        setError(
          err instanceof Error ? err.message : 'Failed to load reports.',
        );
      })
      .finally(() => {
        if (active && mountedRef.current) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
      mountedRef.current = false;
    };
  }, [page, initialLimit, statusFilter, formatFilter]);

  const hasActiveJobs = reports.some(
    (report) =>
      report.status === 'PENDING' || report.status === 'PROCESSING',
  );

  useEffect(() => {
    if (!hasActiveJobs) return;

    const timer = setInterval(() => {
      void fetchReports(true);
    }, POLL_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [hasActiveJobs, fetchReports]);

  const submitReport = useCallback(
    async (payload: CreateReportPayload) => {
      setSubmitting(true);
      setError(null);
      try {
        const created = await createReport(payload);
        setPage(1);
        await fetchReports(true);
        return created;
      } finally {
        if (mountedRef.current) {
          setSubmitting(false);
        }
      }
    },
    [fetchReports],
  );

  const updateStatusFilter = useCallback((status: ReportStatus | '') => {
    setPage(1);
    setStatusFilter(status);
  }, []);

  const updateFormatFilter = useCallback((format: ReportFormat | '') => {
    setPage(1);
    setFormatFilter(format);
  }, []);

  return {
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
    refresh: () => fetchReports(false),
    submitReport,
  };
}
