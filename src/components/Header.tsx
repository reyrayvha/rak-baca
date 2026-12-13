import { useState } from 'react'
import type { MenuItem } from '../types'

interface HeaderProps {
  nama: string
  nim: string
  menu: MenuItem[]
}

/** Bilah atas: logo, navigasi, dan identitas mahasiswa. */
function Header({ nama, nim, menu }: HeaderProps) {
  // State lokal: apakah menu sedang terbuka di layar kecil.
  const [menuTerbuka, setMenuTerbuka] = useState(false)

  const tutupMenu = () => setMenuTerbuka(false)

  return (
    <header className="header">
      <div className="header__inner wadah">
        <a href="#beranda" className="brand" onClick={tutupMenu}>
          <span className="brand__logo" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Rak Baca
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuTerbuka}
          aria-controls="menu-utama"
          onClick={() => setMenuTerbuka((terbuka) => !terbuka)}
        >
          <span className="header__toggle-ikon" aria-hidden="true" />
          <span className="sr-only">{menuTerbuka ? 'Tutup menu' : 'Buka menu'}</span>
        </button>

        <nav
          id="menu-utama"
          className={menuTerbuka ? 'nav nav--terbuka' : 'nav'}
          aria-label="Navigasi utama"
        >
          <ul>
            {menu.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={tutupMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="identitas">
            <strong>{nama}</strong>
            <span>NIM {nim}</span>
          </p>
        </nav>
      </div>
    </header>
  )
}

export default Header
