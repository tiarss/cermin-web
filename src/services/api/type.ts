export type ApiResponse<TData> = {
  data: TData;
  message?: string;
  status?: string;
};

export type ApiErrorResponse = {
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
  statusCode?: number;
};

export type ApiError = {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
};
