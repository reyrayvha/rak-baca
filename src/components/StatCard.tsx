interface StatCardProps {
  label: string
  nilai: string | number
  keterangan?: string
  aksen?: 'hijau' | 'kuning' | 'merah' | 'biru'
}

/** Kartu angka ringkasan. Dipakai ulang untuk setiap statistik rak. */
function StatCard({ label, nilai, keterangan, aksen = 'hijau' }: StatCardProps) {
  return (
    <div className={`stat stat--${aksen}`}>
      <span className="stat__label">{label}</span>
      <strong className="stat__nilai">{nilai}</strong>
      {keterangan && <span className="stat__keterangan">{keterangan}</span>}
    </div>
  )
}

export default StatCard
