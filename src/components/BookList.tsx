import type { Buku, StatusBaca } from '../types'
import BookCard from './BookCard'
import EmptyState from './EmptyState'

interface BookListProps {
  daftarBuku: Buku[]
  adaFilter: boolean
  onUbahStatus: (id: string, status: StatusBaca) => void
  onUbahRating: (id: string, rating: number) => void
  onHapus: (id: string) => void
  onResetFilter: () => void
  onTambahBuku: () => void
}

/** Menampilkan kumpulan BookCard, atau pesan kosong bila tidak ada buku. */
function BookList({
  daftarBuku,
  adaFilter,
  onUbahStatus,
  onUbahRating,
  onHapus,
  onResetFilter,
  onTambahBuku,
}: BookListProps) {
  if (daftarBuku.length === 0) {
    return adaFilter ? (
      <EmptyState
        judul="Tidak ada buku yang cocok"
        pesan="Coba kata kunci lain atau ubah filter status dan genre."
        labelAksi="Tampilkan semua buku"
        onAksi={onResetFilter}
      />
    ) : (
      <EmptyState
        judul="Rak masih kosong"
        pesan="Mulai dengan menambahkan buku yang sedang atau ingin kamu baca."
        labelAksi="Tambah buku pertama"
        onAksi={onTambahBuku}
      />
    )
  }

  return (
    <div className="daftar-buku">
      {daftarBuku.map((buku) => (
        <BookCard
          key={buku.id}
          buku={buku}
          onUbahStatus={onUbahStatus}
          onUbahRating={onUbahRating}
          onHapus={onHapus}
        />
      ))}
    </div>
  )
}

export default BookList
