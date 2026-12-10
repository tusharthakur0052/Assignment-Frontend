export type ReportFormat = 'CSV' | 'PDF';

export type ReportStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface ReportFilters {
  startDate?: string;
  endDate?: string;
}

export interface ReportItem {
  id: string;
  name: string;
  format: ReportFormat;
  status: ReportStatus;
  storageType: string;
  filePath: string | null;
  fileName: string | null;
  mimeType: string | null;
  errorMessage: string | null;
  retryCount: number;
  filters: ReportFilters | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface CreateReportPayload {
  name: string;
  format: ReportFormat;
  filters?: ReportFilters;
}

export interface CreateReportResponse {
  id: string;
  name: string;
  format: ReportFormat;
  status: ReportStatus;
  message: string;
}

export interface ReportsQueryParams {
  page?: number;
  limit?: number;
  status?: ReportStatus | '';
  format?: ReportFormat | '';
}

export interface PaginatedReportsResponse {
  data: ReportItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
