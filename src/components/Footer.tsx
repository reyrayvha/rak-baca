import type { Mahasiswa } from '../types'

const TAHUN = new Date().getFullYear()

interface FooterProps {
  mahasiswa: Mahasiswa
}

/** Bagian "Tentang": identitas pembuat dan tautan ke portfolio serta repository. */
function Footer({ mahasiswa }: FooterProps) {
  return (
    <footer className="footer" id="tentang">
      <div className="wadah footer__grid">
        <div>
          <h2 className="footer__judul">Tentang Rak Baca</h2>
          <p>
            Rak Baca adalah katalog buku bacaan pribadi yang dibangun dengan React, Vite, dan
            TypeScript. Dibuat untuk Tugas Pertemuan 7 mata kuliah {mahasiswa.mataKuliah}{' '}
            dengan materi <em>Component-Based UI Development</em>.
          </p>
          <p className="footer__tautan">
            <a href={mahasiswa.portfolio} target="_blank" rel="noreferrer">
              Website portfolio
            </a>
            <a href={mahasiswa.repository} target="_blank" rel="noreferrer">
              Source code di GitHub
            </a>
          </p>
        </div>

        <dl className="footer__identitas">
          <div>
            <dt>Nama</dt>
            <dd>{mahasiswa.nama}</dd>
          </div>
          <div>
            <dt>NIM</dt>
            <dd>{mahasiswa.nim}</dd>
          </div>
          <div>
            <dt>Kampus</dt>
            <dd>
              {mahasiswa.kampus}, Semester {mahasiswa.semester}
            </dd>
          </div>
        </dl>
      </div>
      <p className="footer__bawah wadah">
        © {TAHUN} {mahasiswa.nama}
      </p>
    </footer>
  )
}

export default Footer
