import { useState, type CSSProperties } from 'react'
import { DAFTAR_STATUS, LABEL_STATUS_SINGKAT, WARNA_GENRE } from '../data/konstanta'
import type { Buku, StatusBaca } from '../types'
import RatingStars from './RatingStars'
import StatusBadge from './StatusBadge'

interface BookCardProps {
  buku: Buku
  onUbahStatus: (id: string, status: StatusBaca) => void
  onUbahRating: (id: string, rating: number) => void
  onHapus: (id: string) => void
}

/** Ambil huruf depan dua kata pertama judul untuk sampul. */
function inisialJudul(judul: string): string {
  return judul
    .split(/\s+/)
    .filter((kata) => !['the', 'a', 'an'].includes(kata.toLowerCase()))
    .slice(0, 2)
    .map((kata) => kata[0])
    .join('')
    .toUpperCase()
}

/** Satu buku di rak, lengkap dengan aksi ubah status, rating, sinopsis, dan hapus. */
function BookCard({ buku, onUbahStatus, onUbahRating, onHapus }: BookCardProps) {
  const [sinopsisTerbuka, setSinopsisTerbuka] = useState(false)
  const [konfirmasiHapus, setKonfirmasiHapus] = useState(false)

  const gayaSampul = { '--warna-sampul': WARNA_GENRE[buku.genre] } as CSSProperties

  return (
    <article className={`kartu kartu--${buku.status}`}>
      <div className="kartu__sampul" style={gayaSampul} aria-hidden="true">
        <span>{inisialJudul(buku.judul)}</span>
      </div>

      <div className="kartu__isi">
        <div className="kartu__atas">
          <StatusBadge status={buku.status} />
          <span className="kartu__genre">{buku.genre}</span>
        </div>

        <h3 className="kartu__judul">{buku.judul}</h3>
        <p className="kartu__penulis">
          {buku.penulis} · {buku.tahun}
        </p>

        {/* Rating hanya bisa diberikan untuk buku yang sudah selesai dibaca. */}
        {buku.status === 'selesai' ? (
          <RatingStars
            nilai={buku.rating}
            judulBuku={buku.judul}
            onUbah={(rating) => onUbahRating(buku.id, rating)}
          />
        ) : (
          <p className="kartu__catatan">
            {buku.status === 'dibaca'
              ? 'Selesaikan dulu untuk memberi rating.'
              : 'Masih dalam daftar tunggu.'}
          </p>
        )}

        {sinopsisTerbuka && (
          <p className="kartu__sinopsis">{buku.sinopsis || 'Belum ada sinopsis untuk buku ini.'}</p>
        )}

        <div className="status-pilih" role="group" aria-label={`Ubah status ${buku.judul}`}>
          {DAFTAR_STATUS.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={buku.status === status}
              className={buku.status === status ? 'aktif' : undefined}
              onClick={() => onUbahStatus(buku.id, status)}
            >
              {LABEL_STATUS_SINGKAT[status]}
            </button>
          ))}
        </div>

        <div className="kartu__aksi">
          <button
            type="button"
            className="tombol-teks"
            aria-expanded={sinopsisTerbuka}
            onClick={() => setSinopsisTerbuka((terbuka) => !terbuka)}
          >
            {sinopsisTerbuka ? 'Sembunyikan sinopsis' : 'Lihat sinopsis'}
          </button>

          {konfirmasiHapus ? (
            <span className="konfirmasi">
              Hapus buku ini?
              <button
                type="button"
                className="tombol-teks tombol-teks--bahaya"
                onClick={() => onHapus(buku.id)}
              >
                Ya, hapus
              </button>
              <button type="button" className="tombol-teks" onClick={() => setKonfirmasiHapus(false)}>
                Batal
              </button>
            </span>
          ) : (
            <button
              type="button"
              className="tombol-teks tombol-teks--bahaya"
              onClick={() => setKonfirmasiHapus(true)}
            >
              Hapus
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default BookCard
