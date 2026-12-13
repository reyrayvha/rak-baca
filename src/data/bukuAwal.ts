import type { Buku } from '../types'

/** Isi rak saat aplikasi pertama kali dibuka. */
export const bukuAwal: Buku[] = [
  {
    id: 'laskar-pelangi',
    judul: 'Laskar Pelangi',
    penulis: 'Andrea Hirata',
    genre: 'Fiksi',
    tahun: 2005,
    status: 'selesai',
    rating: 5,
    sinopsis:
      'Sepuluh anak dari keluarga sederhana di Belitung bersekolah di sebuah SD Muhammadiyah yang hampir ditutup, dan tetap gigih mengejar pendidikan.',
    ditambahkan: '2026-11-02T08:00:00.000Z',
  },
  {
    id: 'bumi-manusia',
    judul: 'Bumi Manusia',
    penulis: 'Pramoedya Ananta Toer',
    genre: 'Fiksi',
    tahun: 1980,
    status: 'dibaca',
    rating: 0,
    sinopsis:
      'Minke, pemuda pribumi yang bersekolah di HBS pada masa Hindia Belanda, jatuh cinta pada Annelies dan berhadapan dengan ketidakadilan hukum kolonial.',
    ditambahkan: '2026-11-10T08:00:00.000Z',
  },
  {
    id: 'filosofi-teras',
    judul: 'Filosofi Teras',
    penulis: 'Henry Manampiring',
    genre: 'Pengembangan Diri',
    tahun: 2018,
    status: 'selesai',
    rating: 4,
    sinopsis:
      'Pengantar filsafat Stoa untuk pembaca Indonesia: memisahkan hal yang bisa kita kendalikan dari yang tidak, supaya hidup lebih tenang.',
    ditambahkan: '2026-11-05T08:00:00.000Z',
  },
  {
    id: 'clean-code',
    judul: 'Clean Code',
    penulis: 'Robert C. Martin',
    genre: 'Teknologi',
    tahun: 2008,
    status: 'dibaca',
    rating: 0,
    sinopsis:
      'Prinsip menulis kode yang mudah dibaca dan dirawat: penamaan yang jelas, fungsi yang kecil, dan kebiasaan merapikan kode sedikit demi sedikit.',
    ditambahkan: '2026-11-20T08:00:00.000Z',
  },
  {
    id: 'sapiens',
    judul: 'Sapiens',
    penulis: 'Yuval Noah Harari',
    genre: 'Nonfiksi',
    tahun: 2011,
    status: 'ingin',
    rating: 0,
    sinopsis:
      'Riwayat singkat umat manusia, dari revolusi kognitif dan revolusi pertanian sampai revolusi ilmiah.',
    ditambahkan: '2026-11-25T08:00:00.000Z',
  },
  {
    id: 'laut-bercerita',
    judul: 'Laut Bercerita',
    penulis: 'Leila S. Chudori',
    genre: 'Fiksi',
    tahun: 2017,
    status: 'ingin',
    rating: 0,
    sinopsis:
      'Biru Laut, aktivis mahasiswa yang dihilangkan menjelang 1998, dan keluarga yang terus menunggu kabarnya.',
    ditambahkan: '2026-12-01T08:00:00.000Z',
  },
  {
    id: 'atomic-habits',
    judul: 'Atomic Habits',
    penulis: 'James Clear',
    genre: 'Pengembangan Diri',
    tahun: 2018,
    status: 'selesai',
    rating: 4,
    sinopsis:
      'Perubahan kecil yang dilakukan konsisten bisa berlipat menjadi hasil besar. Buku ini membahas cara membangun kebiasaan baik dan meninggalkan yang buruk.',
    ditambahkan: '2026-10-28T08:00:00.000Z',
  },
  {
    id: 'pragmatic-programmer',
    judul: 'The Pragmatic Programmer',
    penulis: 'Andrew Hunt & David Thomas',
    genre: 'Teknologi',
    tahun: 1999,
    status: 'ingin',
    rating: 0,
    sinopsis:
      'Kumpulan kebiasaan praktis bagi programmer, seperti prinsip DRY, menulis kode yang mudah diubah, dan terus belajar.',
    ditambahkan: '2026-12-08T08:00:00.000Z',
  },
]
