import { isAxiosError, AxiosError } from 'axios';

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}

export function isTimeoutError(error: unknown): boolean {
  return isAxiosError(error) && error.code === AxiosError.ECONNABORTED;
}

export function getErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) return 'Something went wrong. Please try again.';

  if (error.response) {
    return 'The TV-SHOW API is having problems. Please try again later.';
  }
  if (isTimeoutError(error)) {
    return 'The request took too long. Your connection may be slow, please try again.';
  }

  return "We couldn't reach the server. Check your internet connection, or wait a few seconds and try again.";
}
