import { useState, type ChangeEvent, type FormEvent } from 'react'
import { DAFTAR_STATUS, LABEL_STATUS } from '../data/konstanta'
import type { DataBukuBaru, Genre, StatusBaca } from '../types'

interface BookFormProps {
  daftarGenre: Genre[]
  onSimpan: (data: DataBukuBaru) => void
  onBatal: () => void
}

interface IsianForm {
  judul: string
  penulis: string
  genre: Genre
  tahun: string
  status: StatusBaca
  isbn: string
  halaman: string
  sinopsis: string
}

const tahunIni = new Date().getFullYear()

const ISIAN_KOSONG: IsianForm = {
  judul: '',
  penulis: '',
  genre: 'Fiksi',
  tahun: '',
  status: 'ingin',
  isbn: '',
  halaman: '',
  sinopsis: '',
}

/** Form terkontrol untuk menambahkan buku baru ke rak. */
function BookForm({ daftarGenre, onSimpan, onBatal }: BookFormProps) {
  const [isian, setIsian] = useState<IsianForm>(ISIAN_KOSONG)
  const [galat, setGalat] = useState<string | null>(null)

  // Satu handler untuk semua input: nama field diambil dari atribut name.
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target
    setIsian((lama) => ({ ...lama, [name]: value }))
    setGalat(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const tahun = Number(isian.tahun)
    const isbn = isian.isbn.replace(/[\s-]/g, '').toUpperCase()
    const halaman = Number(isian.halaman)

    if (!isian.judul.trim() || !isian.penulis.trim()) {
      setGalat('Judul dan penulis wajib diisi.')
      return
    }
    if (!Number.isInteger(tahun) || tahun < 1000 || tahun > tahunIni) {
      setGalat(`Tahun terbit harus angka antara 1000 dan ${tahunIni}.`)
      return
    }
    if (isbn && !/^(\d{9}[\dX]|\d{13})$/.test(isbn)) {
      setGalat('ISBN harus 10 atau 13 digit. Tanda hubung boleh ditulis.')
      return
    }
    if (isian.halaman && (!Number.isInteger(halaman) || halaman < 1)) {
      setGalat('Jumlah halaman harus angka bulat lebih dari 0.')
      return
    }

    onSimpan({
      judul: isian.judul.trim(),
      penulis: isian.penulis.trim(),
      genre: isian.genre,
      tahun,
      status: isian.status,
      rating: 0,
      sinopsis: isian.sinopsis.trim(),
      isbn: isbn || undefined,
      halaman: isian.halaman ? halaman : undefined,
      halamanDibaca: isian.status === 'dibaca' ? 0 : undefined,
      selesaiPada: isian.status === 'selesai' ? new Date().toISOString() : undefined,
    })
    setIsian(ISIAN_KOSONG)
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <label className="field field--lebar">
          <span>Judul buku</span>
          <input
            name="judul"
            value={isian.judul}
            onChange={handleChange}
            placeholder="Contoh: Ronggeng Dukuh Paruk"
            autoFocus
          />
        </label>

        <label className="field">
          <span>Penulis</span>
          <input name="penulis" value={isian.penulis} onChange={handleChange} placeholder="Nama penulis" />
        </label>

        <label className="field">
          <span>Tahun terbit</span>
          <input
            name="tahun"
            type="number"
            inputMode="numeric"
            min={1000}
            max={tahunIni}
            value={isian.tahun}
            onChange={handleChange}
            placeholder={String(tahunIni)}
          />
        </label>

        <label className="field">
          <span>Genre</span>
          <select name="genre" value={isian.genre} onChange={handleChange}>
            {daftarGenre.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Status</span>
          <select name="status" value={isian.status} onChange={handleChange}>
            {DAFTAR_STATUS.map((status) => (
              <option key={status} value={status}>
                {LABEL_STATUS[status]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>
            ISBN <small>(opsional, untuk sampul)</small>
          </span>
          <input
            name="isbn"
            value={isian.isbn}
            onChange={handleChange}
            inputMode="numeric"
            autoComplete="off"
            placeholder="978-602-…"
          />
        </label>

        <label className="field">
          <span>
            Jumlah halaman <small>(opsional)</small>
          </span>
          <input
            name="halaman"
            type="number"
            inputMode="numeric"
            min={1}
            value={isian.halaman}
            onChange={handleChange}
          />
        </label>

        <label className="field field--lebar">
          <span>
            Sinopsis <small>(opsional)</small>
          </span>
          <textarea
            name="sinopsis"
            rows={3}
            value={isian.sinopsis}
            onChange={handleChange}
            placeholder="Ringkasan singkat isi buku"
          />
        </label>
      </div>

      {galat && (
        <p className="form__galat" role="alert">
          {galat}
        </p>
      )}

      <div className="form__aksi">
        <button type="button" className="tombol tombol--garis" onClick={onBatal}>
          Batal
        </button>
        <button type="submit" className="tombol">
          Simpan ke rak
        </button>
      </div>
    </form>
  )
}

export default BookForm
