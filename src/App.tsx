import { useCallback, useEffect, useMemo, useState } from 'react'
import BookDetail from './components/BookDetail'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import Drawer from './components/Drawer'
import EmptyState from './components/EmptyState'
import FilterBar from './components/FilterBar'
import Footer from './components/Footer'
import Header from './components/Header'
import ReadingNow from './components/ReadingNow'
import ReadingSummary from './components/ReadingSummary'
import ShelfSection from './components/ShelfSection'
import Toast from './components/Toast'
import { bukuAwal } from './data/bukuAwal'
import { DAFTAR_GENRE, LABEL_STATUS, TARGET_AWAL } from './data/konstanta'
import { mahasiswa } from './data/profil'
import { useLocalStorage } from './hooks/useLocalStorage'
import type {
  Buku,
  DataBukuBaru,
  FilterStatus,
  Genre,
  MenuItem,
  StatusBaca,
  Tampilan,
  Tema,
  Urutan,
} from './types'

const MENU: MenuItem[] = [
  { href: '#sedang-dibaca', label: 'Sedang dibaca' },
  { href: '#rak', label: 'Rak' },
  { href: '#tentang', label: 'Tentang' },
]

const TAHUN_INI = new Date().getFullYear()
const TEMA_SISTEM: Tema = window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang'

interface IsiToast {
  pesan: string
  /** Isi rak sebelum aksi, untuk tombol Urungkan. */
  sebelum?: Buku[]
}

function urutkan(daftar: Buku[], urutan: Urutan): Buku[] {
  return daftar.toSorted((a, b) => {
    if (urutan === 'judul') return a.judul.localeCompare(b.judul, 'id')
    if (urutan === 'rating') return b.rating - a.rating || a.judul.localeCompare(b.judul, 'id')
    return b.ditambahkan.localeCompare(a.ditambahkan)
  })
}

function App() {
  // State yang disimpan di localStorage.
  const [daftarBuku, setDaftarBuku] = useLocalStorage<Buku[]>('rak-baca:buku-v2', bukuAwal)
  const [target, setTarget] = useLocalStorage<number>('rak-baca:target', TARGET_AWAL)
  const [tema, setTema] = useLocalStorage<Tema>('rak-baca:tema', TEMA_SISTEM)
  const [tampilan, setTampilan] = useLocalStorage<Tampilan>('rak-baca:tampilan', 'grid')

  // State tampilan.
  const [formTerbuka, setFormTerbuka] = useState(false)
  const [idDetail, setIdDetail] = useState<string | null>(null)
  const [kataKunci, setKataKunci] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('semua')
  const [filterGenre, setFilterGenre] = useState<Genre | 'semua'>('semua')
  const [urutan, setUrutan] = useState<Urutan>('terbaru')
  const [toast, setToast] = useState<IsiToast | null>(null)
  const [idDisorot, setIdDisorot] = useState<string | null>(null)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
  }, [tema])

  const tutupToast = useCallback(() => setToast(null), [])

  function tambahBuku(data: DataBukuBaru) {
    const bukuBaru: Buku = { ...data, id: crypto.randomUUID(), ditambahkan: new Date().toISOString() }
    setDaftarBuku((lama) => [bukuBaru, ...lama])
    setFormTerbuka(false)
    setIdDisorot(bukuBaru.id)
    setToast({ pesan: `${bukuBaru.judul} masuk ke rak ${LABEL_STATUS[bukuBaru.status]}` })
  }

  function hapusBuku(id: string) {
    const buku = daftarBuku.find((b) => b.id === id)
    if (!buku) return
    setToast({ pesan: `${buku.judul} dihapus dari rak`, sebelum: daftarBuku })
    setDaftarBuku((lama) => lama.filter((b) => b.id !== id))
    setIdDetail(null)
  }

  function ubahStatus(id: string, status: StatusBaca) {
    const buku = daftarBuku.find((b) => b.id === id)
    if (!buku || buku.status === status) return
    setToast({ pesan: `${buku.judul} dipindah ke ${LABEL_STATUS[status]}`, sebelum: daftarBuku })
    setIdDisorot(id)
    setDaftarBuku((lama) =>
      lama.map((b) => {
        if (b.id !== id) return b
        if (status === 'selesai') {
          return { ...b, status, selesaiPada: new Date().toISOString(), halamanDibaca: b.halaman ?? b.halamanDibaca }
        }
        if (status === 'dibaca') return { ...b, status, halamanDibaca: b.halamanDibaca ?? 0, selesaiPada: undefined }
        return { ...b, status, selesaiPada: undefined }
      }),
    )
  }

  function ubahBuku(id: string, perubahan: Partial<Buku>) {
    setDaftarBuku((lama) => lama.map((b) => (b.id === id ? { ...b, ...perubahan } : b)))
  }

  function urungkan() {
    if (toast?.sebelum) setDaftarBuku(toast.sebelum)
    setToast(null)
  }

  function resetFilter() {
    setKataKunci('')
    setFilterStatus('semua')
    setFilterGenre('semua')
  }

  const adaFilter = kataKunci.trim() !== '' || filterStatus !== 'semua' || filterGenre !== 'semua'

  // Data turunan: dihitung dari state setiap render, tidak disimpan terpisah.
  const bukuCocok = useMemo(() => {
    const kunci = kataKunci.trim().toLowerCase()
    return urutkan(
      daftarBuku.filter(
        (buku) =>
          (filterStatus === 'semua' || buku.status === filterStatus) &&
          (filterGenre === 'semua' || buku.genre === filterGenre) &&
          (kunci === '' ||
            buku.judul.toLowerCase().includes(kunci) ||
            buku.penulis.toLowerCase().includes(kunci)),
      ),
      urutan,
    )
  }, [daftarBuku, kataKunci, filterStatus, filterGenre, urutan])

  const perRak: Record<StatusBaca, Buku[]> = {
    dibaca: bukuCocok.filter((b) => b.status === 'dibaca'),
    ingin: bukuCocok.filter((b) => b.status === 'ingin'),
    selesai: bukuCocok.filter((b) => b.status === 'selesai'),
  }

  const jumlahPerStatus: Record<FilterStatus, number> = {
    semua: daftarBuku.length,
    ingin: daftarBuku.filter((b) => b.status === 'ingin').length,
    dibaca: daftarBuku.filter((b) => b.status === 'dibaca').length,
    selesai: daftarBuku.filter((b) => b.status === 'selesai').length,
  }

  const selesaiTahunIni = daftarBuku.filter(
    (b) => b.status === 'selesai' && b.selesaiPada?.startsWith(String(TAHUN_INI)),
  ).length

  const bukuDetail = daftarBuku.find((b) => b.id === idDetail) ?? null
  const tampilkanRak = (status: StatusBaca) =>
    (filterStatus === 'semua' || filterStatus === status) && (perRak[status].length > 0 || !adaFilter)

  const aksiRak = {
    idDisorot,
    onBuka: setIdDetail,
    onUbahStatus: ubahStatus,
    onHapus: hapusBuku,
  }

  return (
    <>
      <a className="lewati" href="#sedang-dibaca">
        Langsung ke rak
      </a>
      <Header
        menu={MENU}
        tema={tema}
        onGantiTema={() => setTema(tema === 'gelap' ? 'terang' : 'gelap')}
        onTambahBuku={() => setFormTerbuka(true)}
      />

      <main id="beranda">
        <ReadingSummary
          nama={mahasiswa.nama}
          nim={mahasiswa.nim}
          tahun={TAHUN_INI}
          target={target}
          selesaiTahunIni={selesaiTahunIni}
          jumlahPerStatus={jumlahPerStatus}
          onUbahTarget={setTarget}
        />

        <div className="wadah isi">
          {tampilkanRak('dibaca') && (
            <ShelfSection id="sedang-dibaca" judul={LABEL_STATUS.dibaca} jumlah={perRak.dibaca.length}>
              {perRak.dibaca.length > 0 ? (
                <ReadingNow
                  daftarBuku={perRak.dibaca}
                  onUbahHalaman={(id, halaman) => ubahBuku(id, { halamanDibaca: halaman })}
                  {...aksiRak}
                />
              ) : (
                <EmptyState
                  judul="Belum ada buku yang sedang dibaca"
                  pesan="Buka menu ⋯ pada buku di rak Ingin dibaca, lalu pilih Pindah ke Sedang dibaca."
                />
              )}
            </ShelfSection>
          )}

          <FilterBar
            kataKunci={kataKunci}
            filterStatus={filterStatus}
            filterGenre={filterGenre}
            urutan={urutan}
            tampilan={tampilan}
            daftarGenre={DAFTAR_GENRE}
            jumlahPerStatus={jumlahPerStatus}
            jumlahTampil={bukuCocok.length}
            adaFilter={adaFilter}
            onKataKunciChange={setKataKunci}
            onFilterStatusChange={setFilterStatus}
            onFilterGenreChange={setFilterGenre}
            onUrutanChange={setUrutan}
            onTampilanChange={setTampilan}
            onReset={resetFilter}
          />

          {(['ingin', 'selesai'] as const).map((status) =>
            tampilkanRak(status) ? (
              <ShelfSection
                key={status}
                id={`rak-${status}`}
                judul={LABEL_STATUS[status]}
                jumlah={perRak[status].length}
              >
                {perRak[status].length > 0 ? (
                  <BookList daftarBuku={perRak[status]} tampilan={tampilan} {...aksiRak} />
                ) : (
                  <EmptyState
                    judul={status === 'ingin' ? 'Daftar tunggu kosong' : 'Belum ada buku yang selesai'}
                    pesan={
                      status === 'ingin'
                        ? 'Catat buku yang ingin kamu baca berikutnya supaya tidak lupa.'
                        : 'Buku yang ditandai selesai akan muncul di sini beserta rating kamu.'
                    }
                    labelAksi={status === 'ingin' ? 'Tambah buku' : undefined}
                    onAksi={status === 'ingin' ? () => setFormTerbuka(true) : undefined}
                  />
                )}
              </ShelfSection>
            ) : null,
          )}

          {adaFilter && bukuCocok.length === 0 && (
            <EmptyState
              judul="Tidak ada buku yang cocok"
              pesan="Coba kata kunci lain, atau tampilkan lagi semua rak."
              labelAksi="Hapus filter"
              onAksi={resetFilter}
            />
          )}
        </div>
      </main>

      <Footer mahasiswa={mahasiswa} />

      <Drawer terbuka={formTerbuka} judul="Tambah buku" onTutup={() => setFormTerbuka(false)}>
        <BookForm daftarGenre={DAFTAR_GENRE} onSimpan={tambahBuku} onBatal={() => setFormTerbuka(false)} />
      </Drawer>

      <Drawer terbuka={bukuDetail !== null} judul="Detail buku" onTutup={() => setIdDetail(null)}>
        {bukuDetail && (
          <BookDetail
            buku={bukuDetail}
            onUbahStatus={ubahStatus}
            onUbahRating={(id, rating) => ubahBuku(id, { rating })}
            onUbahHalaman={(id, halaman) => ubahBuku(id, { halamanDibaca: halaman })}
            onUbahJumlahHalaman={(id, halaman) => ubahBuku(id, { halaman })}
            onHapus={hapusBuku}
          />
        )}
      </Drawer>

      {toast && (
        <Toast
          key={toast.pesan + String(Boolean(toast.sebelum))}
          pesan={toast.pesan}
          onUrungkan={toast.sebelum ? urungkan : undefined}
          onTutup={tutupToast}
        />
      )}
    </>
  )
}

export default App
