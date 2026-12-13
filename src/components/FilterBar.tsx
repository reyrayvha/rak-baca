import { LABEL_STATUS, LABEL_URUTAN } from '../data/konstanta'
import type { FilterStatus, Genre, Urutan } from '../types'

interface FilterBarProps {
  kataKunci: string
  filterStatus: FilterStatus
  filterGenre: Genre | 'semua'
  urutan: Urutan
  daftarGenre: Genre[]
  jumlahPerStatus: Record<FilterStatus, number>
  jumlahTampil: number
  adaFilter: boolean
  onKataKunciChange: (nilai: string) => void
  onFilterStatusChange: (status: FilterStatus) => void
  onFilterGenreChange: (genre: Genre | 'semua') => void
  onUrutanChange: (urutan: Urutan) => void
  onReset: () => void
}

const PILIHAN_STATUS: FilterStatus[] = ['semua', 'ingin', 'dibaca', 'selesai']

/** Kolom pencarian, tab status, pilihan genre, dan urutan. */
function FilterBar({
  kataKunci,
  filterStatus,
  filterGenre,
  urutan,
  daftarGenre,
  jumlahPerStatus,
  jumlahTampil,
  adaFilter,
  onKataKunciChange,
  onFilterStatusChange,
  onFilterGenreChange,
  onUrutanChange,
  onReset,
}: FilterBarProps) {
  return (
    <div className="filter">
      <div className="filter__tab" role="tablist" aria-label="Filter status">
        {PILIHAN_STATUS.map((status) => (
          <button
            key={status}
            type="button"
            role="tab"
            aria-selected={filterStatus === status}
            className={filterStatus === status ? 'aktif' : undefined}
            onClick={() => onFilterStatusChange(status)}
          >
            {status === 'semua' ? 'Semua' : LABEL_STATUS[status]}
            <span className="filter__jumlah">{jumlahPerStatus[status]}</span>
          </button>
        ))}
      </div>

      <div className="filter__baris">
        <label className="filter__cari">
          <span className="sr-only">Cari judul atau penulis</span>
          <input
            type="search"
            value={kataKunci}
            onChange={(event) => onKataKunciChange(event.target.value)}
            placeholder="Cari judul atau penulis…"
          />
        </label>

        <label className="filter__pilih">
          <span>Genre</span>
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

        <label className="filter__pilih">
          <span>Urutkan</span>
          <select value={urutan} onChange={(event) => onUrutanChange(event.target.value as Urutan)}>
            {(Object.keys(LABEL_URUTAN) as Urutan[]).map((pilihan) => (
              <option key={pilihan} value={pilihan}>
                {LABEL_URUTAN[pilihan]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="filter__ringkasan" aria-live="polite">
        <span>
          Menampilkan <strong>{jumlahTampil}</strong> dari {jumlahPerStatus.semua} buku
        </span>
        {adaFilter && (
          <button type="button" className="tombol-teks" onClick={onReset}>
            Hapus filter
          </button>
        )}
      </p>
    </div>
  )
}

export default FilterBar
