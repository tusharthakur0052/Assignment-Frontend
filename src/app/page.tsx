'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

interface HealthStatus {
  status: 'ok' | 'degraded';
  services: {
    postgres: 'up' | 'down';
    redis: 'up' | 'down';
  };
  timestamp: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export default function Home() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = useCallback(async () => {
    const response = await fetch(`${API_URL}/health`, { cache: 'no-store' });
    return (await response.json()) as HealthStatus;
  }, []);

  const handleRefresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loadHealth();
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(
        err instanceof Error ? err.message : 'Unable to reach backend API',
      );
    } finally {
      setLoading(false);
    }
  }, [loadHealth]);

  useEffect(() => {
    let active = true;
    loadHealth()
      .then((data) => {
        if (!active) return;
        setHealth(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setHealth(null);
        setError(
          err instanceof Error ? err.message : 'Unable to reach backend API',
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [loadHealth]);

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Background Report Generation System
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Phase 1 — Service &amp; Infrastructure Health Check
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/reports"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Open Reports
            </Link>
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading}
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              {loading ? 'Checking...' : 'Refresh'}
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
              Backend unreachable ({API_URL}): {error}
            </div>
          )}

          {health && (
            <div className="space-y-3">
              <StatusRow
                label="Backend API"
                status={health.status === 'ok' ? 'up' : 'degraded'}
              />
              <StatusRow label="PostgreSQL" status={health.services.postgres} />
              <StatusRow label="Redis" status={health.services.redis} />
              <p className="pt-2 text-xs text-zinc-500 dark:text-zinc-400">
                Last checked: {new Date(health.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function StatusRow({
  label,
  status,
}: {
  label: string;
  status: 'up' | 'down' | 'degraded';
}) {
  const badgeClasses =
    status === 'up'
      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
      : status === 'degraded'
        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
        : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300';

  return (
    <div className="flex items-center justify-between rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-800">
      <span className="font-medium">{label}</span>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${badgeClasses}`}
      >
        {status}
      </span>
    </div>
  );
}
