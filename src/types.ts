/** Status membaca sebuah buku. */
export type StatusBaca = 'ingin' | 'dibaca' | 'selesai'

/** Genre yang tersedia di rak. */
export type Genre = 'Fiksi' | 'Nonfiksi' | 'Pengembangan Diri' | 'Teknologi'

/** Pilihan urutan daftar buku. */
export type Urutan = 'terbaru' | 'judul' | 'rating'

/** Filter status: salah satu status, atau semua. */
export type FilterStatus = StatusBaca | 'semua'

export interface Buku {
  id: string
  judul: string
  penulis: string
  genre: Genre
  tahun: number
  status: StatusBaca
  /** 0 berarti belum diberi rating; 1–5 bintang. */
  rating: number
  sinopsis: string
  /** Waktu buku dimasukkan ke rak (ISO 8601). */
  ditambahkan: string
}

/** Data yang diisi lewat form; id dan waktu dibuat otomatis. */
export type DataBukuBaru = Omit<Buku, 'id' | 'ditambahkan'>

export interface Mahasiswa {
  nama: string
  nim: string
  kampus: string
  semester: number
  mataKuliah: string
  portfolio: string
  repository: string
}

export interface MenuItem {
  href: string
  label: string
}
