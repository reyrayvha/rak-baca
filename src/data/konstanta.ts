import type { Genre, StatusBaca, Urutan } from '../types'

export const DAFTAR_STATUS: StatusBaca[] = ['ingin', 'dibaca', 'selesai']

export const DAFTAR_GENRE: Genre[] = ['Fiksi', 'Nonfiksi', 'Pengembangan Diri', 'Teknologi']

export const LABEL_STATUS: Record<StatusBaca, string> = {
  ingin: 'Ingin dibaca',
  dibaca: 'Sedang dibaca',
  selesai: 'Selesai',
}

export const LABEL_STATUS_SINGKAT: Record<StatusBaca, string> = {
  ingin: 'Ingin',
  dibaca: 'Dibaca',
  selesai: 'Selesai',
}

export const LABEL_URUTAN: Record<Urutan, string> = {
  terbaru: 'Terakhir ditambahkan',
  judul: 'Judul A–Z',
  rating: 'Rating tertinggi',
}

export const NAMA_RAK: Record<StatusBaca, string> = {
  ingin: 'Ingin dibaca',
  dibaca: 'Sedang dibaca',
  selesai: 'Sudah selesai',
}

/** Warna kain sampul cadangan menurut genre (dipakai jika sampul asli tidak ada). */
export const WARNA_GENRE: Record<Genre, string> = {
  Fiksi: '#9b3b4a',
  Nonfiksi: '#2f5d73',
  'Pengembangan Diri': '#9a6424',
  Teknologi: '#3b3f73',
}

/** Jumlah halaman yang ditambah atau dikurangi oleh tombol progres cepat. */
export const LANGKAH_HALAMAN = 10

/** Target baca tahunan awal. */
export const TARGET_AWAL = 12
