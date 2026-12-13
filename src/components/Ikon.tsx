export type NamaIkon =
  | 'tambah'
  | 'kurang'
  | 'cari'
  | 'bulan'
  | 'matahari'
  | 'titik'
  | 'grid'
  | 'daftar'
  | 'tutup'
  | 'hapus'
  | 'buku'

interface IkonProps {
  nama: NamaIkon
  ukuran?: number
}

// Garis-garis SVG sederhana 24×24, digambar dengan stroke agar mengikuti warna teks.
const JALUR: Record<NamaIkon, string> = {
  tambah: 'M12 5v14M5 12h14',
  kurang: 'M5 12h14',
  cari: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  bulan: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z',
  matahari:
    'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  titik: 'M5 12h.01M12 12h.01M19 12h.01',
  grid: 'M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z',
  daftar: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  tutup: 'M6 6l12 12M18 6L6 18',
  hapus: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  buku: 'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',
}

/** Ikon garis yang dipakai di tombol. Selalu dekoratif; label ada di tombolnya. */
function Ikon({ nama, ukuran = 20 }: IkonProps) {
  const tebal = nama === 'titik' ? 3 : 1.9
  return (
    <svg
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={tebal}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={JALUR[nama]} />
    </svg>
  )
}

export default Ikon
