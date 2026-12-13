import type { MenuItem, Tema } from '../types'
import Ikon from './Ikon'

interface HeaderProps {
  menu: MenuItem[]
  tema: Tema
  onGantiTema: () => void
  onTambahBuku: () => void
}

/** Bilah atas yang ringkas: nama aplikasi, navigasi, mode gelap, dan tombol tambah buku. */
function Header({ menu, tema, onGantiTema, onTambahBuku }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner wadah">
        <a href="#beranda" className="brand">
          <span className="brand__logo" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Rak Baca
        </a>

        <nav className="nav" aria-label="Navigasi utama">
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__aksi">
          <button
            type="button"
            className="tombol-ikon"
            onClick={onGantiTema}
            aria-label={tema === 'gelap' ? 'Pakai mode terang' : 'Pakai mode gelap'}
          >
            <Ikon nama={tema === 'gelap' ? 'matahari' : 'bulan'} />
          </button>
          <button type="button" className="tombol" aria-label="Tambah buku" onClick={onTambahBuku}>
            <Ikon nama="tambah" ukuran={18} />
            <span>
              Tambah <span className="header__sembunyi-hp">buku</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
