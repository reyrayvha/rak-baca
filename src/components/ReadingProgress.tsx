import { LANGKAH_HALAMAN } from '../data/konstanta'
import Ikon from './Ikon'

interface ReadingProgressProps {
  halamanDibaca: number
  halaman?: number
  judulBuku: string
  /** Jika diisi, tombol −/+ muncul untuk mengubah halaman. */
  onUbah?: (halamanBaru: number) => void
}

/** Garis progres halaman dengan tombol cepat −10 dan +10. */
function ReadingProgress({ halamanDibaca, halaman, judulBuku, onUbah }: ReadingProgressProps) {
  const persen = halaman ? Math.min(100, Math.round((halamanDibaca / halaman) * 100)) : 0

  function geser(selisih: number) {
    if (!onUbah) return
    const batasAtas = halaman ?? Number.MAX_SAFE_INTEGER
    onUbah(Math.min(batasAtas, Math.max(0, halamanDibaca + selisih)))
  }

  return (
    <div className="progres">
      <div className="progres__teks">
        {halaman ? (
          <>
            <span>
              Halaman <strong>{halamanDibaca}</strong> dari {halaman}
            </span>
            <span className="progres__persen">{persen}%</span>
          </>
        ) : (
          <span>
            Halaman <strong>{halamanDibaca}</strong>
            <span className="progres__catatan">, jumlah halaman belum diisi</span>
          </span>
        )}
      </div>

      {halaman !== undefined && (
        <div
          className="progres__jalur"
          role="progressbar"
          aria-label={`Progres membaca ${judulBuku}`}
          aria-valuemin={0}
          aria-valuemax={halaman}
          aria-valuenow={halamanDibaca}
          aria-valuetext={`${persen} persen`}
        >
          <span className="progres__isi" style={{ width: `${persen}%` }} />
        </div>
      )}

      {onUbah && (
        <div className="progres__tombol">
          <button
            type="button"
            className="tombol-ikon"
            onClick={() => geser(-LANGKAH_HALAMAN)}
            disabled={halamanDibaca <= 0}
            aria-label={`Kurangi ${LANGKAH_HALAMAN} halaman ${judulBuku}`}
          >
            <Ikon nama="kurang" />
          </button>
          <button
            type="button"
            className="tombol-ikon"
            onClick={() => geser(LANGKAH_HALAMAN)}
            disabled={halaman !== undefined && halamanDibaca >= halaman}
            aria-label={`Tambah ${LANGKAH_HALAMAN} halaman ${judulBuku}`}
          >
            <Ikon nama="tambah" />
          </button>
        </div>
      )}
    </div>
  )
}

export default ReadingProgress
