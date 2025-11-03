// src/shared/api/handleApiError.ts
import { showError } from '@/shared/utils/toast.utils';

export interface ApiErrorResult {
  message: string;
}

export function handleApiError(
  error: any,
  showUI: boolean = true
): ApiErrorResult {
  let message = 'Something went wrong';

  // If already handled, re-throw
  if (error.isHandled) throw error;

  // Log safely
  if (error?.response?.data) {
    console.error('API Error:', {
      message: error.response.data?.message,
      statusCode: error.response.data?.error?.statusCode,
      code: error.response.data?.error?.code,
    });
  } else {
    console.error('API Error (no response):', error.message || error);
  }

  // No response (network, timeout, etc.)
  if (!error.response) {
    message = error.message || message;
    if (showUI) showError(message);
  } else {
    const { status, data } = error.response;
    const errorObj = (data as any)?.error;

    message =
      errorObj?.message ||
      (data as any)?.message ||
      message;

    if (errorObj?.code && errorObj?.message) {
      message = `${errorObj.message} (Code: ${errorObj.code})`;
    }

    // Custom normalizations
    if (message.includes('Special ID already in use')) {
      message = 'Special ID is already in use by another user';
    } else if (message.includes('Special ID already exists in store')) {
      message = 'Special ID already exists in the store';
    } else if (message.includes('Cannot downgrade duration')) {
      message = 'Cannot downgrade the duration of this item. Please choose a longer duration.';
    }

    // UI per status
    if (showUI) {
      switch (status) {
        case 401:
          showError('Unauthorized: Please log in again.');
          break;
        case 403: {
          const backendMsg = errorObj?.message || (data as any)?.message;
          const finalMsg =
            backendMsg && backendMsg.trim().length > 0
              ? backendMsg
              : "Access denied: You don’t have permission to perform this action.";
          showError(finalMsg, '', 3000);
          break;
        }
        case 404:
          showError('Not Found: The requested resource was not found.');
          break;
        case 429:
          showError('Too Many Requests: Please try again later.');
          break;
        case 500:
          showError(message);
          break;
        default:
          showError(message);
          break;
      }
    }
  }

  const thrownError = Object.assign(new Error(message), { message }, { isHandled: true });
  throw thrownError;
}