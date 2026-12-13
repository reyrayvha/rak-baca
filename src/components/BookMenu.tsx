import { useEffect, useRef, useState } from 'react'
import { DAFTAR_STATUS, LABEL_STATUS } from '../data/konstanta'
import type { StatusBaca } from '../types'
import Ikon from './Ikon'

interface BookMenuProps {
  judulBuku: string
  status: StatusBaca
  onUbahStatus: (status: StatusBaca) => void
  onDetail: () => void
  onHapus: () => void
}

/** Tombol titik tiga yang membuka daftar aksi untuk satu buku. */
function BookMenu({ judulBuku, status, onUbahStatus, onDetail, onHapus }: BookMenuProps) {
  const [terbuka, setTerbuka] = useState(false)
  const wadah = useRef<HTMLDivElement>(null)
  const tombol = useRef<HTMLButtonElement>(null)

  // Tutup menu saat klik di luar atau saat menekan Esc.
  useEffect(() => {
    if (!terbuka) return
    function klikLuar(event: PointerEvent) {
      if (!wadah.current?.contains(event.target as Node)) setTerbuka(false)
    }
    function tekanTombol(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setTerbuka(false)
        tombol.current?.focus()
      }
    }
    document.addEventListener('pointerdown', klikLuar)
    document.addEventListener('keydown', tekanTombol)
    return () => {
      document.removeEventListener('pointerdown', klikLuar)
      document.removeEventListener('keydown', tekanTombol)
    }
  }, [terbuka])

  function pilih(aksi: () => void) {
    setTerbuka(false)
    aksi()
  }

  return (
    <div className="menu" ref={wadah}>
      <button
        ref={tombol}
        type="button"
        className="tombol-ikon tombol-ikon--polos"
        aria-expanded={terbuka}
        aria-label={`Aksi untuk ${judulBuku}`}
        onClick={() => setTerbuka((nilai) => !nilai)}
      >
        <Ikon nama="titik" />
      </button>

      {terbuka && (
        <ul className="menu__daftar">
          {DAFTAR_STATUS.filter((s) => s !== status).map((s) => (
            <li key={s}>
              <button type="button" onClick={() => pilih(() => onUbahStatus(s))}>
                Pindah ke {LABEL_STATUS[s]}
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => pilih(onDetail)}>
              Lihat detail
            </button>
          </li>
          <li className="menu__pemisah">
            <button type="button" className="menu__bahaya" onClick={() => pilih(onHapus)}>
              Hapus dari rak
            </button>
          </li>
        </ul>
      )}
    </div>
  )
}

export default BookMenu
