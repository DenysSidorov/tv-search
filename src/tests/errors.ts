import { AxiosError, type AxiosResponse } from 'axios';

export function createHttpError(status: number): AxiosError {
  const response = { status } as AxiosResponse;
  return new AxiosError('Request failed', undefined, undefined, undefined, response);
}

export function createTimeoutError(): AxiosError {
  return new AxiosError('Timeout exceeded', AxiosError.ECONNABORTED);
}

export function createNetworkError(): AxiosError {
  return new AxiosError('Network Error', AxiosError.ERR_NETWORK);
}
