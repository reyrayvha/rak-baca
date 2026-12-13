import { useState } from 'react'
import BookList from './components/BookList'
import Footer from './components/Footer'
import Header from './components/Header'
import { bukuAwal } from './data/bukuAwal'
import { mahasiswa } from './data/profil'
import type { Buku, MenuItem, StatusBaca } from './types'

const MENU: MenuItem[] = [
  { href: '#ringkasan', label: 'Ringkasan' },
  { href: '#rak', label: 'Rak Buku' },
  { href: '#tentang', label: 'Tentang' },
]

function App() {
  const [daftarBuku, setDaftarBuku] = useState<Buku[]>(bukuAwal)

  function hapusBuku(id: string) {
    setDaftarBuku((lama) => lama.filter((buku) => buku.id !== id))
  }

  function ubahStatus(id: string, status: StatusBaca) {
    setDaftarBuku((lama) => lama.map((buku) => (buku.id === id ? { ...buku, status } : buku)))
  }

  function ubahRating(id: string, rating: number) {
    setDaftarBuku((lama) => lama.map((buku) => (buku.id === id ? { ...buku, rating } : buku)))
  }

  return (
    <>
      <Header nama={mahasiswa.nama} nim={mahasiswa.nim} menu={MENU} />

      <main id="beranda">
        <section className="pembuka wadah" id="ringkasan">
          <div className="pembuka__teks">
            <p className="label-kecil">Katalog buku pribadi</p>
            <h1>Semua bacaanmu, tertata di satu rak.</h1>
            <p className="pembuka__oleh">
              Dibuat oleh <strong>{mahasiswa.nama}</strong> · NIM {mahasiswa.nim}
            </p>
          </div>
        </section>

        <section className="rak wadah" id="rak" aria-labelledby="judul-rak">
          <div className="rak__kepala">
            <h2 id="judul-rak">Rak Buku</h2>
          </div>

          <BookList
            daftarBuku={daftarBuku}
            adaFilter={false}
            onUbahStatus={ubahStatus}
            onUbahRating={ubahRating}
            onHapus={hapusBuku}
            onResetFilter={() => {}}
            onTambahBuku={() => {}}
          />
        </section>
      </main>

      <Footer mahasiswa={mahasiswa} />
    </>
  )
}

export default App
