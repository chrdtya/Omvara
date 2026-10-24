/**
 * Simulasi request ke backend.
 * Saat backend siap, ganti pemanggilan `mock()` di setiap service dengan `fetch()`
 * ke endpoint API — komponen tidak perlu diubah.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export function mock<T>(data: T, delayMs = 30): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), delayMs));
}
