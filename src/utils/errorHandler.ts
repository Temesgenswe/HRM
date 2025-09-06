// Interface for API error responses
export interface APIErrorResponse {
  status_code: number;
  status: string;
  message: string;
  errors?: Array<{ field: string; message: string }>;
  request_id?: string;
}

// Interface for structured error objects
export interface StructuredError {
  error: true;
  status?: number;
  data?: APIErrorResponse;
  message: string;
  isNetworkError?: boolean;
  isTimeoutError?: boolean;
}

/**
 * Handles API errors and returns a structured error object
 * @param error - The error object from axios or other sources
 * @returns StructuredError object with user-friendly message
 */
export const handleAPIError = (error: unknown): StructuredError => {
  console.log(error);
  // Default error message
  let errorMessage = "An unexpected error occurred. Please try again.";
  let status: number | undefined;
  let data: APIErrorResponse | undefined;
  let isNetworkError = false;
  let isTimeoutError = false;

  if (error && typeof error === "object" && "response" in error) {
    // Handle axios error responses
    const axiosError = error as {
      response: { status: number; data: APIErrorResponse };
    };
    status = axiosError.response.status;
    data = axiosError.response.data;

    switch (status) {
      case 400:
        errorMessage = data?.message || "Bad request. Please check your input.";
        break;
      case 401:
        errorMessage = data?.message || "Invalid credentials.";
        break;
      case 403:
        errorMessage =
          data?.message ||
          "Access denied. You don't have permission to perform this action.";
        break;
      case 404:
        errorMessage =
          data?.message || "Service not found. Please contact support.";
        break;
      case 422:
        errorMessage =
          data?.message || "Validation error. Please check your input.";
        break;
      case 429:
        errorMessage =
          data?.message || "Too many requests. Please try again later.";
        break;
      case 500:
        errorMessage = data?.message || "Server error. Please try again later.";
        break;
      case 502:
        errorMessage = data?.message || "Bad gateway. Please try again later.";
        break;
      case 503:
        errorMessage =
          data?.message || "Service unavailable. Please try again later.";
        break;
     
      default:
        errorMessage =
          data?.message ||
          `Error ${status}: ${data?.status || "Unknown error"}`;
    }
  } else if (error && typeof error === "object" && "request" in error) {
    // Request was made but no response received
    errorMessage = "Network error. Please check your connection.";
    isNetworkError = true;
  } else if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    (error as { code: string }).code === "ECONNABORTED"
  ) {
    // Request timeout
    errorMessage = "Request timeout. Please try again.";
    isTimeoutError = true;
  } else if (error instanceof Error) {
    // Standard Error object
    errorMessage =
      error.message || "An unexpected error occurred. Please try again.";
  }

  return {
    error: true,
    status,
    data,
    message: errorMessage,
    isNetworkError,
    isTimeoutError,
  };
};

/**
 * Gets a user-friendly error message for display in the UI
 * @param error - The error object from axios or other sources
 * @returns User-friendly error message string
 */
export const getErrorMessage = (error: unknown): string => {
  return handleAPIError(error).message;
};

/**
 * Checks if an error is a specific HTTP status code
 * @param error - The error object
 * @param statusCode - The HTTP status code to check
 * @returns boolean indicating if the error matches the status code
 */
export const isErrorStatus = (error: unknown, statusCode: number): boolean => {
  const structuredError = handleAPIError(error);
  return structuredError.status === statusCode;
};

/**
 * Checks if an error is a network error (no response received)
 * @param error - The error object
 * @returns boolean indicating if it's a network error
 */
export const isNetworkError = (error: unknown): boolean => {
  return handleAPIError(error).isNetworkError || false;
};

/**
 * Checks if an error is a timeout error
 * @param error - The error object
 * @returns boolean indicating if it's a timeout error
 */
export const isTimeoutError = (error: unknown): boolean => {
  return handleAPIError(error).isTimeoutError || false;
};
