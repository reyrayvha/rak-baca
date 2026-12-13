import { LABEL_STATUS, LABEL_URUTAN } from '../data/konstanta'
import type { FilterStatus, Genre, Tampilan, Urutan } from '../types'
import Ikon from './Ikon'

interface FilterBarProps {
  kataKunci: string
  filterStatus: FilterStatus
  filterGenre: Genre | 'semua'
  urutan: Urutan
  tampilan: Tampilan
  daftarGenre: Genre[]
  jumlahPerStatus: Record<FilterStatus, number>
  jumlahTampil: number
  adaFilter: boolean
  onKataKunciChange: (nilai: string) => void
  onFilterStatusChange: (status: FilterStatus) => void
  onFilterGenreChange: (genre: Genre | 'semua') => void
  onUrutanChange: (urutan: Urutan) => void
  onTampilanChange: (tampilan: Tampilan) => void
  onReset: () => void
}

const PILIHAN_STATUS: FilterStatus[] = ['semua', 'dibaca', 'ingin', 'selesai']

/** Bilah alat di atas rak: cari, saring status dan genre, urutan, dan pilihan tampilan. */
function FilterBar({
  kataKunci,
  filterStatus,
  filterGenre,
  urutan,
  tampilan,
  daftarGenre,
  jumlahPerStatus,
  jumlahTampil,
  adaFilter,
  onKataKunciChange,
  onFilterStatusChange,
  onFilterGenreChange,
  onUrutanChange,
  onTampilanChange,
  onReset,
}: FilterBarProps) {
  return (
    <div className="alat" id="rak">
      <div className="alat__atas">
        <label className="cari">
          <Ikon nama="cari" ukuran={18} />
          <span className="sr-only">Cari judul atau penulis</span>
          <input
            type="search"
            value={kataKunci}
            onChange={(event) => onKataKunciChange(event.target.value)}
            placeholder="Cari judul atau penulis"
          />
        </label>

        <div className="alat__pilihan">
          <label className="pilih">
            <span className="sr-only">Genre</span>
            <select
              value={filterGenre}
              onChange={(event) => onFilterGenreChange(event.target.value as Genre | 'semua')}
            >
              <option value="semua">Semua genre</option>
              {daftarGenre.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </label>

          <label className="pilih">
            <span className="sr-only">Urutkan</span>
            <select value={urutan} onChange={(event) => onUrutanChange(event.target.value as Urutan)}>
              {(Object.keys(LABEL_URUTAN) as Urutan[]).map((pilihan) => (
                <option key={pilihan} value={pilihan}>
                  {LABEL_URUTAN[pilihan]}
                </option>
              ))}
            </select>
          </label>

          <div className="tampilan" role="group" aria-label="Tampilan rak">
            <button
              type="button"
              className="tombol-ikon"
              aria-pressed={tampilan === 'grid'}
              aria-label="Tampilan sampul"
              onClick={() => onTampilanChange('grid')}
            >
              <Ikon nama="grid" />
            </button>
            <button
              type="button"
              className="tombol-ikon"
              aria-pressed={tampilan === 'daftar'}
              aria-label="Tampilan daftar"
              onClick={() => onTampilanChange('daftar')}
            >
              <Ikon nama="daftar" />
            </button>
          </div>
        </div>
      </div>

      <div className="chip-grup" role="group" aria-label="Saring menurut status">
        {PILIHAN_STATUS.map((status) => (
          <button
            key={status}
            type="button"
            className="chip"
            aria-pressed={filterStatus === status}
            onClick={() => onFilterStatusChange(status)}
          >
            {status === 'semua' ? 'Semua' : LABEL_STATUS[status]}
            <span className="chip__jumlah">{jumlahPerStatus[status]}</span>
          </button>
        ))}
      </div>

      {adaFilter && (
        <p className="alat__hasil" aria-live="polite">
          <span>
            {jumlahTampil === 0 ? 'Tidak ada buku yang cocok' : `${jumlahTampil} buku cocok`}
          </span>
          <button type="button" className="tautan" onClick={onReset}>
            Hapus filter
          </button>
        </p>
      )}
    </div>
  )
}

export default FilterBar
