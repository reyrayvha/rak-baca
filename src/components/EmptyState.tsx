interface EmptyStateProps {
  judul: string
  pesan: string
  labelAksi?: string
  onAksi?: () => void
}

/** Pesan yang tampil ketika tidak ada data untuk ditampilkan. */
function EmptyState({ judul, pesan, labelAksi, onAksi }: EmptyStateProps) {
  return (
    <div className="kosong">
      <span className="kosong__ikon" aria-hidden="true">
        <span />
        <span />
      </span>
      <h3>{judul}</h3>
      <p>{pesan}</p>
      {labelAksi && onAksi && (
        <button type="button" className="tombol tombol--garis" onClick={onAksi}>
          {labelAksi}
        </button>
      )}
    </div>
  )
}

export default EmptyState
