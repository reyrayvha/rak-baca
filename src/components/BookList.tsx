import type { Buku, StatusBaca, Tampilan } from '../types'
import BookCard from './BookCard'

interface BookListProps {
  daftarBuku: Buku[]
  tampilan: Tampilan
  idDisorot: string | null
  onBuka: (id: string) => void
  onUbahStatus: (id: string, status: StatusBaca) => void
  onHapus: (id: string) => void
}

/** Menampilkan buku-buku satu rak sebagai deretan sampul atau daftar baris. */
function BookList({ daftarBuku, tampilan, idDisorot, onBuka, onUbahStatus, onHapus }: BookListProps) {
  return (
    <ul className={tampilan === 'grid' ? 'papan' : 'daftar'}>
      {daftarBuku.map((buku) => (
        <BookCard
          key={buku.id}
          buku={buku}
          tampilan={tampilan}
          disorot={buku.id === idDisorot}
          onBuka={onBuka}
          onUbahStatus={onUbahStatus}
          onHapus={onHapus}
        />
      ))}
    </ul>
  )
}

export default BookList
