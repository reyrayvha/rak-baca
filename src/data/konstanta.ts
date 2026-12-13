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

/** Warna sampul buku menurut genre. */
export const WARNA_GENRE: Record<Genre, string> = {
  Fiksi: '#c8553d',
  Nonfiksi: '#3d6c8c',
  'Pengembangan Diri': '#d39a45',
  Teknologi: '#2f4a3a',
}
