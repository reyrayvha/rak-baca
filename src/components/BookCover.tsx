import { useState, type CSSProperties } from 'react'
import { WARNA_GENRE } from '../data/konstanta'
import type { Buku } from '../types'

interface BookCoverProps {
  buku: Pick<Buku, 'judul' | 'penulis' | 'genre' | 'isbn'>
  ukuran?: 'kecil' | 'sedang' | 'besar'
}

/**
 * URL sampul dari Open Library Covers API. `default=false` membuat API membalas 404 jika tidak ada.
 * Semua ukuran memakai versi M: versi L jauh lebih lambat, sedangkan M sudah tersimpan
 * di cache browser dari kartu buku sehingga panel detail langsung menampilkan sampul.
 */
function urlSampul(isbn: string): string {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`
}

/**
 * Sampul buku. Menampilkan sampul asli berdasarkan ISBN; selama dimuat, atau
 * jika ISBN kosong dan sampul gagal dimuat, yang tampil adalah sampul cadangan
 * berisi judul dan penulis di atas warna genre.
 */
function BookCover({ buku, ukuran = 'sedang' }: BookCoverProps) {
  // Menyimpan ISBN yang gagal dan yang sudah selesai dimuat, agar ISBN baru dicoba lagi.
  const [isbnGagal, setIsbnGagal] = useState<string | null>(null)
  const [isbnTermuat, setIsbnTermuat] = useState<string | null>(null)
  const pakaiAsli = Boolean(buku.isbn) && isbnGagal !== buku.isbn
  const gaya = { '--warna-sampul': WARNA_GENRE[buku.genre] } as CSSProperties

  // Sampul cadangan selalu digambar lebih dulu, sehingga rak tidak tampak kosong
  // selama sampul asli masih dimuat. Sampul asli lalu muncul menutupinya.
  return (
    <div
      className={`sampul sampul--${ukuran} sampul--cadangan`}
      style={gaya}
      role="img"
      aria-label={`Sampul ${buku.judul}`}
    >
      <span className="sampul__judul">{buku.judul}</span>
      <span className="sampul__penulis">{buku.penulis}</span>
      {pakaiAsli && buku.isbn && (
        <img
          key={buku.isbn}
          className={isbnTermuat === buku.isbn ? 'sampul__foto sampul__foto--termuat' : 'sampul__foto'}
          src={urlSampul(buku.isbn)}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setIsbnTermuat(buku.isbn ?? null)}
          onError={() => setIsbnGagal(buku.isbn ?? null)}
        />
      )}
    </div>
  )
}

export default BookCover
