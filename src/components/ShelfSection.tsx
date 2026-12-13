import type { ReactNode } from 'react'

interface ShelfSectionProps {
  id: string
  judul: string
  jumlah: number
  keterangan?: string
  children: ReactNode
}

/** Satu bagian rak: judul rak, jumlah buku, lalu isinya. */
function ShelfSection({ id, judul, jumlah, keterangan, children }: ShelfSectionProps) {
  return (
    <section className="rak" id={id} aria-labelledby={`${id}-judul`}>
      <header className="rak__kepala">
        <h2 id={`${id}-judul`}>
          {judul} <span className="rak__jumlah">{jumlah}</span>
        </h2>
        {keterangan && <p className="rak__keterangan">{keterangan}</p>}
      </header>
      {children}
    </section>
  )
}

export default ShelfSection
