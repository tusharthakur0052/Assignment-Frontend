import type {
  CreateReportPayload,
  CreateReportResponse,
  PaginatedReportsResponse,
  ReportItem,
  ReportsQueryParams,
} from '@/types/report.types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

async function handleJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = (await response.json()) as {
        message?: string | string[];
      };
      if (Array.isArray(body.message)) {
        message = body.message.join(', ');
      } else if (typeof body.message === 'string') {
        message = body.message;
      }
    } catch {
      // ignore JSON parse errors on non-JSON error bodies
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function createReport(
  payload: CreateReportPayload,
): Promise<CreateReportResponse> {
  const response = await fetch(`${API_BASE_URL}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleJsonResponse<CreateReportResponse>(response);
}

export async function listReports(
  params: ReportsQueryParams = {},
): Promise<PaginatedReportsResponse> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', String(params.page));
  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.status) searchParams.set('status', params.status);
  if (params.format) searchParams.set('format', params.format);

  const query = searchParams.toString();
  const url = `${API_BASE_URL}/reports${query ? `?${query}` : ''}`;
  const response = await fetch(url, { cache: 'no-store' });
  return handleJsonResponse<PaginatedReportsResponse>(response);
}

export async function getReport(id: string): Promise<ReportItem> {
  const response = await fetch(`${API_BASE_URL}/reports/${id}`, {
    cache: 'no-store',
  });
  return handleJsonResponse<ReportItem>(response);
}

export function getReportDownloadUrl(id: string): string {
  return `${API_BASE_URL}/reports/${id}/download`;
}
