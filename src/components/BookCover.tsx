import { useState, type CSSProperties } from 'react'
import { WARNA_GENRE } from '../data/konstanta'
import type { Buku } from '../types'

interface BookCoverProps {
  buku: Pick<Buku, 'judul' | 'penulis' | 'genre' | 'isbn'>
  ukuran?: 'kecil' | 'sedang' | 'besar'
}

/** URL sampul dari Open Library Covers API. `default=false` membuat API membalas 404 jika tidak ada. */
function urlSampul(isbn: string, ukuran: BookCoverProps['ukuran']): string {
  const kode = ukuran === 'besar' ? 'L' : 'M'
  return `https://covers.openlibrary.org/b/isbn/${isbn}-${kode}.jpg?default=false`
}

/**
 * Sampul buku. Menampilkan sampul asli berdasarkan ISBN; jika ISBN kosong
 * atau sampul gagal dimuat, menampilkan sampul cadangan berisi judul dan
 * penulis di atas warna genre.
 */
function BookCover({ buku, ukuran = 'sedang' }: BookCoverProps) {
  // Menyimpan ISBN yang gagal dimuat, agar ISBN baru dicoba lagi.
  const [isbnGagal, setIsbnGagal] = useState<string | null>(null)
  const pakaiAsli = Boolean(buku.isbn) && isbnGagal !== buku.isbn

  if (pakaiAsli && buku.isbn) {
    const isbn = buku.isbn
    return (
      <img
        className={`sampul sampul--${ukuran}`}
        src={urlSampul(isbn, ukuran)}
        alt={`Sampul ${buku.judul}`}
        loading="lazy"
        decoding="async"
        onError={() => setIsbnGagal(isbn)}
      />
    )
  }

  const gaya = { '--warna-sampul': WARNA_GENRE[buku.genre] } as CSSProperties
  return (
    <div className={`sampul sampul--${ukuran} sampul--cadangan`} style={gaya} role="img" aria-label={`Sampul ${buku.judul}`}>
      <span className="sampul__judul">{buku.judul}</span>
      <span className="sampul__penulis">{buku.penulis}</span>
    </div>
  )
}

export default BookCover
