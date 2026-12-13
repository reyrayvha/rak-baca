interface RatingStarsProps {
  nilai: number
  /** Jika diisi, bintang bisa diklik; jika tidak, hanya tampilan. */
  onUbah?: (nilaiBaru: number) => void
  judulBuku?: string
}

const BINTANG = [1, 2, 3, 4, 5]

/** Lima bintang untuk menampilkan atau mengubah rating. */
function RatingStars({ nilai, onUbah, judulBuku = 'buku ini' }: RatingStarsProps) {
  if (!onUbah) {
    return (
      <span className="bintang" aria-label={`Rating ${nilai} dari 5`}>
        {BINTANG.map((n) => (
          <span key={n} className={n <= nilai ? 'bintang__isi' : 'bintang__kosong'} aria-hidden="true">
            ★
          </span>
        ))}
      </span>
    )
  }

  return (
    <div className="bintang" role="group" aria-label={`Rating untuk ${judulBuku}`}>
      {BINTANG.map((n) => (
        <button
          key={n}
          type="button"
          className={n <= nilai ? 'bintang__isi' : 'bintang__kosong'}
          aria-label={`Beri ${n} bintang`}
          aria-pressed={n === nilai}
          // Klik bintang yang sama sekali lagi untuk menghapus rating.
          onClick={() => onUbah(n === nilai ? 0 : n)}
        >
          ★
        </button>
      ))}
      <span className="bintang__teks">{nilai > 0 ? `${nilai}/5` : 'Belum dinilai'}</span>
    </div>
  )
}

export default RatingStars
