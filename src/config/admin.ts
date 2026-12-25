/**
 * Konfigurasi Mode Admin (proteksi UI statis sisi klien, bukan autentikasi server).
 *
 * Cara mengganti PIN:
 * 1. Ubah environment variable VITE_ADMIN_PIN di .env.local atau dashboard Vercel, ATAU
 * 2. Ubah nilai fallback di bawah ini sebelum build & push ke GitHub.
 */
export const ADMIN_PIN: string = (import.meta.env.VITE_ADMIN_PIN as string | undefined)?.trim() || '2026';

export const ADMIN_STORAGE_KEY = 'sti_jadwal_dynamic_data_v1';
export const ADMIN_UNLOCK_SESSION_KEY = 'sti_jadwal_admin_unlocked_v1';
