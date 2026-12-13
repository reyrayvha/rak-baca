import Footer from './components/Footer'
import Header from './components/Header'
import { mahasiswa } from './data/profil'
import type { MenuItem } from './types'

const MENU: MenuItem[] = [
  { href: '#ringkasan', label: 'Ringkasan' },
  { href: '#rak', label: 'Rak Buku' },
  { href: '#tentang', label: 'Tentang' },
]

function App() {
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
      </main>

      <Footer mahasiswa={mahasiswa} />
    </>
  )
}

export default App
