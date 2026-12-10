'use client';

import { useState, type FormEvent } from 'react';
import type { CreateReportPayload, ReportFormat } from '@/types/report.types';

interface ReportFormProps {
  submitting: boolean;
  onSubmit: (payload: CreateReportPayload) => Promise<unknown>;
}

export function ReportForm({ submitting, onSubmit }: ReportFormProps) {
  const [name, setName] = useState('');
  const [format, setFormat] = useState<ReportFormat>('CSV');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);
    setSubmitError(null);
    setSuccessMessage(null);

    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError('Please enter a report name.');
      return;
    }

    if (startDate && endDate && startDate > endDate) {
      setValidationError('Start date cannot be after end date.');
      return;
    }

    const filters =
      startDate || endDate
        ? {
            ...(startDate ? { startDate } : {}),
            ...(endDate ? { endDate } : {}),
          }
        : undefined;

    try {
      await onSubmit({
        name: trimmedName,
        format,
        ...(filters ? { filters } : {}),
      });
      setName('');
      setStartDate('');
      setEndDate('');
      setSuccessMessage(
        `Queued "${trimmedName}" (${format}) for background generation.`,
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Failed to request report.',
      );
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Request New Report
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Reports are generated asynchronously in the background.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="report-name"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Report Name
          </label>
          <input
            id="report-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Monthly Users Report"
            maxLength={255}
            disabled={submitting}
            className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
          />
        </div>

        <div>
          <label
            htmlFor="report-format"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Format
          </label>
          <select
            id="report-format"
            value={format}
            onChange={(e) => setFormat(e.target.value as ReportFormat)}
            disabled={submitting}
            className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400"
          >
            <option value="CSV">CSV</option>
            <option value="PDF">PDF</option>
          </select>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {submitting ? 'Queueing...' : 'Generate Report'}
          </button>
        </div>

        <div>
          <label
            htmlFor="start-date"
            className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            Start Date (optional)
          </label>
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            disabled={submitting}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div>
          <label
            htmlFor="end-date"
            className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            End Date (optional)
          </label>
          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            disabled={submitting}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
      </div>

      {validationError && (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/50 dark:text-amber-300">
          {validationError}
        </p>
      )}

      {submitError && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
          {submitError}
        </p>
      )}

      {successMessage && (
        <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-300">
          {successMessage}
        </p>
      )}
    </form>
  );
}
