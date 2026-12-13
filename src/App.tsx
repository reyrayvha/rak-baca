import { useMemo, useState } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import FilterBar from './components/FilterBar'
import Footer from './components/Footer'
import Header from './components/Header'
import StatCard from './components/StatCard'
import { bukuAwal } from './data/bukuAwal'
import { DAFTAR_GENRE } from './data/konstanta'
import { mahasiswa } from './data/profil'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Buku, DataBukuBaru, FilterStatus, Genre, MenuItem, StatusBaca, Urutan } from './types'

const MENU: MenuItem[] = [
  { href: '#ringkasan', label: 'Ringkasan' },
  { href: '#rak', label: 'Rak Buku' },
  { href: '#tentang', label: 'Tentang' },
]

function App() {
  // State utama: daftar buku (disimpan di localStorage).
  const [daftarBuku, setDaftarBuku] = useLocalStorage<Buku[]>('rak-baca:buku-v2', bukuAwal)

  // State tampilan: form tambah, pencarian, filter, dan urutan.
  const [formTerbuka, setFormTerbuka] = useState(false)
  const [kataKunci, setKataKunci] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('semua')
  const [filterGenre, setFilterGenre] = useState<Genre | 'semua'>('semua')
  const [urutan, setUrutan] = useState<Urutan>('terbaru')

  function tambahBuku(data: DataBukuBaru) {
    const bukuBaru: Buku = {
      ...data,
      id: crypto.randomUUID(),
      ditambahkan: new Date().toISOString(),
    }
    setDaftarBuku((lama) => [bukuBaru, ...lama])
    setFormTerbuka(false)
  }

  function hapusBuku(id: string) {
    setDaftarBuku((lama) => lama.filter((buku) => buku.id !== id))
  }

  function ubahStatus(id: string, status: StatusBaca) {
    setDaftarBuku((lama) => lama.map((buku) => (buku.id === id ? { ...buku, status } : buku)))
  }

  function ubahRating(id: string, rating: number) {
    setDaftarBuku((lama) => lama.map((buku) => (buku.id === id ? { ...buku, rating } : buku)))
  }

  function resetFilter() {
    setKataKunci('')
    setFilterStatus('semua')
    setFilterGenre('semua')
  }

  function bukaForm() {
    setFormTerbuka(true)
    document.getElementById('rak')?.scrollIntoView({ behavior: 'smooth' })
  }

  const adaFilter = kataKunci.trim() !== '' || filterStatus !== 'semua' || filterGenre !== 'semua'

  // Data turunan: dihitung ulang dari state, tidak disimpan terpisah.
  const bukuTampil = useMemo(() => {
    const kunci = kataKunci.trim().toLowerCase()
    const hasil = daftarBuku.filter(
      (buku) =>
        (filterStatus === 'semua' || buku.status === filterStatus) &&
        (filterGenre === 'semua' || buku.genre === filterGenre) &&
        (kunci === '' ||
          buku.judul.toLowerCase().includes(kunci) ||
          buku.penulis.toLowerCase().includes(kunci)),
    )
    return hasil.toSorted((a, b) => {
      if (urutan === 'judul') return a.judul.localeCompare(b.judul, 'id')
      if (urutan === 'rating') return b.rating - a.rating || a.judul.localeCompare(b.judul, 'id')
      return b.ditambahkan.localeCompare(a.ditambahkan)
    })
  }, [daftarBuku, kataKunci, filterStatus, filterGenre, urutan])

  const jumlahPerStatus: Record<FilterStatus, number> = {
    semua: daftarBuku.length,
    ingin: daftarBuku.filter((buku) => buku.status === 'ingin').length,
    dibaca: daftarBuku.filter((buku) => buku.status === 'dibaca').length,
    selesai: daftarBuku.filter((buku) => buku.status === 'selesai').length,
  }

  const bukuDinilai = daftarBuku.filter((buku) => buku.status === 'selesai' && buku.rating > 0)
  const rataRating =
    bukuDinilai.length > 0
      ? (bukuDinilai.reduce((total, buku) => total + buku.rating, 0) / bukuDinilai.length).toFixed(1)
      : '–'

  return (
    <>
      <Header nama={mahasiswa.nama} nim={mahasiswa.nim} menu={MENU} />

      <main id="beranda">
        <section className="pembuka wadah" id="ringkasan">
          <div className="pembuka__teks">
            <p className="label-kecil">Katalog buku pribadi</p>
            <h1>Semua bacaanmu, tertata di satu rak.</h1>
            <p>
              Catat buku yang ingin, sedang, dan sudah kamu baca. Beri rating setelah selesai, cari
              cepat berdasarkan judul atau penulis, dan lihat perkembangan membacamu.
            </p>
            <p className="pembuka__oleh">
              Dibuat oleh <strong>{mahasiswa.nama}</strong> · NIM {mahasiswa.nim}
            </p>
          </div>

          <div className="statistik">
            <StatCard label="Total buku" nilai={jumlahPerStatus.semua} keterangan="di rak" />
            <StatCard
              label="Sedang dibaca"
              nilai={jumlahPerStatus.dibaca}
              keterangan="buku berjalan"
              aksen="biru"
            />
            <StatCard
              label="Selesai"
              nilai={jumlahPerStatus.selesai}
              keterangan={`dari ${jumlahPerStatus.semua} buku`}
              aksen="merah"
            />
            <StatCard
              label="Rata-rata rating"
              nilai={rataRating}
              keterangan={`${bukuDinilai.length} buku dinilai`}
              aksen="kuning"
            />
          </div>
        </section>

        <section className="rak wadah" id="rak" aria-labelledby="judul-rak">
          <div className="rak__kepala">
            <h2 id="judul-rak">Rak Buku</h2>
            {!formTerbuka && (
              <button type="button" className="tombol" onClick={() => setFormTerbuka(true)}>
                + Tambah buku
              </button>
            )}
          </div>

          {formTerbuka && (
            <div className="panel-form">
              <h3>Tambah buku baru</h3>
              <BookForm
                daftarGenre={DAFTAR_GENRE}
                onSimpan={tambahBuku}
                onBatal={() => setFormTerbuka(false)}
              />
            </div>
          )}

          <FilterBar
            kataKunci={kataKunci}
            filterStatus={filterStatus}
            filterGenre={filterGenre}
            urutan={urutan}
            daftarGenre={DAFTAR_GENRE}
            jumlahPerStatus={jumlahPerStatus}
            jumlahTampil={bukuTampil.length}
            adaFilter={adaFilter}
            onKataKunciChange={setKataKunci}
            onFilterStatusChange={setFilterStatus}
            onFilterGenreChange={setFilterGenre}
            onUrutanChange={setUrutan}
            onReset={resetFilter}
          />

          <BookList
            daftarBuku={bukuTampil}
            adaFilter={adaFilter}
            onUbahStatus={ubahStatus}
            onUbahRating={ubahRating}
            onHapus={hapusBuku}
            onResetFilter={resetFilter}
            onTambahBuku={bukaForm}
          />
        </section>
      </main>

      <Footer mahasiswa={mahasiswa} />
    </>
  )
}

export default App
