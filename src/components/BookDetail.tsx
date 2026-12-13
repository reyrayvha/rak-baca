import { useState } from 'react'
import { DAFTAR_STATUS, LABEL_STATUS, LABEL_STATUS_SINGKAT } from '../data/konstanta'
import type { Buku, StatusBaca } from '../types'
import BookCover from './BookCover'
import Ikon from './Ikon'
import RatingStars from './RatingStars'
import ReadingProgress from './ReadingProgress'

interface BookDetailProps {
  buku: Buku
  onUbahStatus: (id: string, status: StatusBaca) => void
  onUbahRating: (id: string, rating: number) => void
  onUbahHalaman: (id: string, halaman: number) => void
  onUbahJumlahHalaman: (id: string, halaman: number) => void
  onHapus: (id: string) => void
}

/** Isi panel detail: sampul besar, status, progres atau rating, sinopsis, dan hapus. */
function BookDetail({ buku, onUbahStatus, onUbahRating, onUbahHalaman, onUbahJumlahHalaman, onHapus }: BookDetailProps) {
  const [isianHalaman, setIsianHalaman] = useState('')

  function simpanJumlahHalaman() {
    const nilai = Number(isianHalaman)
    if (Number.isInteger(nilai) && nilai > 0) {
      onUbahJumlahHalaman(buku.id, nilai)
      setIsianHalaman('')
    }
  }

  return (
    <div className="detail">
      <div className="detail__identitas">
        <BookCover buku={buku} ukuran="besar" />
        <div>
          <h3 className="detail__judul">{buku.judul}</h3>
          <p className="detail__penulis">{buku.penulis}</p>
          <dl className="detail__data">
            <div>
              <dt>Terbit</dt>
              <dd>{buku.tahun}</dd>
            </div>
            <div>
              <dt>Genre</dt>
              <dd>{buku.genre}</dd>
            </div>
            {buku.halaman && (
              <div>
                <dt>Tebal</dt>
                <dd>{buku.halaman} halaman</dd>
              </div>
            )}
            {buku.isbn && (
              <div>
                <dt>ISBN</dt>
                <dd>{buku.isbn}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <fieldset className="detail__status">
        <legend>Status</legend>
        <div className="segmen">
          {DAFTAR_STATUS.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={buku.status === status}
              aria-label={LABEL_STATUS[status]}
              onClick={() => onUbahStatus(buku.id, status)}
            >
              {LABEL_STATUS_SINGKAT[status]}
            </button>
          ))}
        </div>
      </fieldset>

      {buku.status === 'dibaca' && (
        <div className="detail__bagian">
          <ReadingProgress
            halamanDibaca={buku.halamanDibaca ?? 0}
            halaman={buku.halaman}
            judulBuku={buku.judul}
            onUbah={(halaman) => onUbahHalaman(buku.id, halaman)}
          />
          {!buku.halaman && (
            <form
              className="detail__halaman"
              onSubmit={(event) => {
                event.preventDefault()
                simpanJumlahHalaman()
              }}
            >
              <label>
                <span>Jumlah halaman buku</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={isianHalaman}
                  onChange={(event) => setIsianHalaman(event.target.value)}
                />
              </label>
              <button type="submit" className="tombol tombol--garis">
                Simpan
              </button>
            </form>
          )}
        </div>
      )}

      {buku.status === 'selesai' && (
        <div className="detail__bagian">
          <p className="detail__label">Rating kamu</p>
          <RatingStars nilai={buku.rating} judulBuku={buku.judul} onUbah={(rating) => onUbahRating(buku.id, rating)} />
        </div>
      )}

      <div className="detail__bagian">
        <p className="detail__label">Sinopsis</p>
        <p className="detail__sinopsis">{buku.sinopsis || 'Belum ada sinopsis untuk buku ini.'}</p>
      </div>

      <button type="button" className="tombol tombol--bahaya" onClick={() => onHapus(buku.id)}>
        <Ikon nama="hapus" ukuran={18} />
        Hapus dari rak
      </button>
    </div>
  )
}

export default BookDetail
