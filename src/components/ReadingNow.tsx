import type { Buku, StatusBaca } from '../types'
import BookCover from './BookCover'
import BookMenu from './BookMenu'
import ReadingProgress from './ReadingProgress'

interface ReadingNowProps {
  daftarBuku: Buku[]
  idDisorot: string | null
  onBuka: (id: string) => void
  onUbahHalaman: (id: string, halaman: number) => void
  onUbahStatus: (id: string, status: StatusBaca) => void
  onHapus: (id: string) => void
}

/** Kartu besar untuk buku yang sedang dibaca, lengkap dengan progres halaman. */
function ReadingNow({ daftarBuku, idDisorot, onBuka, onUbahHalaman, onUbahStatus, onHapus }: ReadingNowProps) {
  return (
    <ul className="sedang">
      {daftarBuku.map((buku) => {
        const halamanDibaca = buku.halamanDibaca ?? 0
        const tamat = buku.halaman !== undefined && halamanDibaca >= buku.halaman

        return (
          <li key={buku.id} className={buku.id === idDisorot ? 'sedang__kartu baru-pindah' : 'sedang__kartu'}>
            <button
              type="button"
              className="sedang__sampul"
              onClick={() => onBuka(buku.id)}
              aria-label={`Buka detail ${buku.judul}`}
            >
              <BookCover buku={buku} />
            </button>

            <div className="sedang__isi">
              <div className="sedang__atas">
                <div>
                  <h3 className="sedang__judul">{buku.judul}</h3>
                  <p className="sedang__penulis">{buku.penulis}</p>
                </div>
                <BookMenu
                  judulBuku={buku.judul}
                  status={buku.status}
                  onUbahStatus={(status) => onUbahStatus(buku.id, status)}
                  onDetail={() => onBuka(buku.id)}
                  onHapus={() => onHapus(buku.id)}
                />
              </div>

              <ReadingProgress
                halamanDibaca={halamanDibaca}
                halaman={buku.halaman}
                judulBuku={buku.judul}
                onUbah={(halaman) => onUbahHalaman(buku.id, halaman)}
              />

              {tamat && (
                <button type="button" className="tombol tombol--stabilo" onClick={() => onUbahStatus(buku.id, 'selesai')}>
                  Tandai selesai
                </button>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ReadingNow
