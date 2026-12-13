import type { Buku, StatusBaca, Tampilan } from '../types'
import BookCover from './BookCover'
import BookMenu from './BookMenu'
import RatingStars from './RatingStars'

interface BookCardProps {
  buku: Buku
  tampilan: Tampilan
  disorot?: boolean
  onBuka: (id: string) => void
  onUbahStatus: (id: string, status: StatusBaca) => void
  onHapus: (id: string) => void
}

/** Satu buku di rak. Mode grid: sampul berdiri di papan rak. Mode daftar: satu baris. */
function BookCard({ buku, tampilan, disorot = false, onBuka, onUbahStatus, onHapus }: BookCardProps) {
  const menu = (
    <BookMenu
      judulBuku={buku.judul}
      status={buku.status}
      onUbahStatus={(status) => onUbahStatus(buku.id, status)}
      onDetail={() => onBuka(buku.id)}
      onHapus={() => onHapus(buku.id)}
    />
  )
  const kelasSorot = disorot ? ' baru-pindah' : ''

  if (tampilan === 'daftar') {
    return (
      <li className={`baris${kelasSorot}`}>
        <button type="button" className="baris__buka" onClick={() => onBuka(buku.id)}>
          <BookCover buku={buku} ukuran="kecil" />
          <span className="baris__teks">
            <span className="baris__judul">{buku.judul}</span>
            <span className="baris__meta">
              {buku.penulis}, {buku.tahun}
            </span>
          </span>
        </button>
        <span className="baris__genre">{buku.genre}</span>
        <span className="baris__status">
          {buku.status === 'selesai' && buku.rating > 0 ? (
            <RatingStars nilai={buku.rating} />
          ) : (
            <span className="baris__meta">{buku.halaman ? `${buku.halaman} halaman` : 'Tebal belum diisi'}</span>
          )}
        </span>
        {menu}
      </li>
    )
  }

  return (
    <li className={`buku${kelasSorot}`}>
      <div className="buku__berdiri">
        <button
          type="button"
          className="buku__sampul"
          onClick={() => onBuka(buku.id)}
          aria-label={`Buka detail ${buku.judul}`}
        >
          <BookCover buku={buku} />
        </button>
      </div>
      <div className="buku__keterangan">
        <div className="buku__teks">
          <h3 className="buku__judul">{buku.judul}</h3>
          <p className="buku__penulis">{buku.penulis}</p>
          {buku.status === 'selesai' && buku.rating > 0 && <RatingStars nilai={buku.rating} />}
        </div>
        {menu}
      </div>
    </li>
  )
}

export default BookCard
