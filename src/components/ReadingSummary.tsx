import { DAFTAR_STATUS, LABEL_STATUS } from '../data/konstanta'
import type { StatusBaca } from '../types'
import Ikon from './Ikon'

interface ReadingSummaryProps {
  nama: string
  nim: string
  tahun: number
  target: number
  selesaiTahunIni: number
  jumlahPerStatus: Record<StatusBaca, number>
  onUbahTarget: (target: number) => void
}

/** Satu baris ringkasan: pemilik rak, target baca tahunan, dan komposisi status. */
function ReadingSummary({
  nama,
  nim,
  tahun,
  target,
  selesaiTahunIni,
  jumlahPerStatus,
  onUbahTarget,
}: ReadingSummaryProps) {
  const total = DAFTAR_STATUS.reduce((jumlah, status) => jumlah + jumlahPerStatus[status], 0)
  const persenTarget = Math.min(100, Math.round((selesaiTahunIni / target) * 100))
  const sisa = Math.max(0, target - selesaiTahunIni)

  return (
    <section className="ringkasan wadah" aria-label="Ringkasan bacaan">
      <h1 className="ringkasan__pemilik">
        Rak baca milik <strong>{nama}</strong>, NIM {nim}
      </h1>

      <div className="ringkasan__baris">
        <div className="target">
          <div className="target__teks">
            <span>
              Target {tahun}: <strong>{selesaiTahunIni}</strong> dari {target} buku
            </span>
            <span className="target__sisa">
              {sisa === 0 ? 'Target tercapai' : `${sisa} buku lagi`}
            </span>
          </div>
          <div
            className="stabilo-jalur"
            role="progressbar"
            aria-label={`Target baca ${tahun}`}
            aria-valuemin={0}
            aria-valuemax={target}
            aria-valuenow={selesaiTahunIni}
          >
            <span style={{ width: `${persenTarget}%` }} />
          </div>
          <div className="target__ubah">
            <span className="sr-only">Ubah target</span>
            <button
              type="button"
              className="tombol-ikon tombol-ikon--kecil"
              onClick={() => onUbahTarget(Math.max(1, target - 1))}
              disabled={target <= 1}
              aria-label="Kurangi target satu buku"
            >
              <Ikon nama="kurang" ukuran={16} />
            </button>
            <button
              type="button"
              className="tombol-ikon tombol-ikon--kecil"
              onClick={() => onUbahTarget(target + 1)}
              aria-label="Tambah target satu buku"
            >
              <Ikon nama="tambah" ukuran={16} />
            </button>
          </div>
        </div>

        <div className="komposisi">
          <div className="komposisi__bar" aria-hidden="true">
            {DAFTAR_STATUS.map((status) =>
              jumlahPerStatus[status] > 0 ? (
                <span
                  key={status}
                  className={`komposisi__bagian komposisi__bagian--${status}`}
                  style={{ flexGrow: jumlahPerStatus[status] }}
                />
              ) : null,
            )}
          </div>
          <ul className="komposisi__legenda" aria-label={`Komposisi ${total} buku`}>
            {DAFTAR_STATUS.map((status) => (
              <li key={status}>
                <span className={`titik titik--${status}`} aria-hidden="true" />
                {LABEL_STATUS[status]} <strong>{jumlahPerStatus[status]}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ReadingSummary
