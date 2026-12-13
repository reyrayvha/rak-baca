import { useEffect, useRef, type ReactNode } from 'react'
import Ikon from './Ikon'

interface DrawerProps {
  terbuka: boolean
  judul: string
  onTutup: () => void
  children: ReactNode
}

/**
 * Panel yang muncul dari kanan (desktop) atau dari bawah (HP).
 * Memakai elemen <dialog> bawaan, sehingga fokus terkunci di dalam panel
 * dan tombol Esc menutupnya.
 */
function Drawer({ terbuka, judul, onTutup, children }: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (terbuka && !dialog.open) dialog.showModal()
    if (!terbuka && dialog.open) dialog.close()
  }, [terbuka])

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label={judul}
      onClose={onTutup}
      // Klik di luar panel (pada latar gelap) menutup drawer.
      onClick={(event) => {
        if (event.target === event.currentTarget) onTutup()
      }}
    >
      <div className="drawer__isi">
        <div className="drawer__kepala">
          <h2>{judul}</h2>
          <button type="button" className="tombol-ikon" onClick={onTutup} aria-label="Tutup panel">
            <Ikon nama="tutup" />
          </button>
        </div>
        {terbuka && children}
      </div>
    </dialog>
  )
}

export default Drawer
