/** Status membaca sebuah buku. */
export type StatusBaca = 'ingin' | 'dibaca' | 'selesai'

/** Genre yang tersedia di rak. */
export type Genre = 'Fiksi' | 'Nonfiksi' | 'Pengembangan Diri' | 'Teknologi'

/** Cara menampilkan rak: sampul berdiri atau daftar baris. */
export type Tampilan = 'grid' | 'daftar'

/** Tema warna aplikasi. */
export type Tema = 'terang' | 'gelap'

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
  /** ISBN-10 atau ISBN-13 tanpa tanda hubung; dipakai untuk mengambil sampul. */
  isbn?: string
  /** Jumlah halaman buku, jika diketahui. */
  halaman?: number
  /** Halaman terakhir yang dibaca (untuk buku berstatus "dibaca"). */
  halamanDibaca?: number
  /** Waktu buku ditandai selesai (ISO 8601). */
  selesaiPada?: string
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
