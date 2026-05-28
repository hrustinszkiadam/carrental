import { isAxiosError } from 'axios';

export function handleApiError(error: unknown, fallback: string = 'Ismeretlen hiba történt!') {
  if (isAxiosError(error)) {
    const msg = error.response?.data.message;
    throw new Error(Array.isArray(msg) ? msg.join(', ') : msg || fallback);
  }

  if (error instanceof Error) {
    throw new Error(error.message);
  }

  throw new Error(fallback);
}
