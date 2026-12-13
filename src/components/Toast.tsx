import { useEffect, useState } from 'react'

interface ToastProps {
  pesan: string
  onUrungkan?: () => void
  onTutup: () => void
  /** Lama toast tampil, dalam milidetik. */
  durasi?: number
}

/** Pemberitahuan singkat di bawah layar, dengan tombol Urungkan. */
function Toast({ pesan, onUrungkan, onTutup, durasi = 8000 }: ToastProps) {
  // Selama kursor atau fokus ada di toast, toast tidak menutup sendiri.
  const [ditahan, setDitahan] = useState(false)

  useEffect(() => {
    if (ditahan) return
    const timer = window.setTimeout(onTutup, durasi)
    return () => window.clearTimeout(timer)
  }, [pesan, onTutup, durasi, ditahan])

  return (
    <div
      className="toast"
      role="status"
      onMouseEnter={() => setDitahan(true)}
      onMouseLeave={() => setDitahan(false)}
      onFocus={() => setDitahan(true)}
      onBlur={() => setDitahan(false)}
    >
      <span>{pesan}</span>
      {onUrungkan && (
        <button type="button" className="toast__aksi" onClick={onUrungkan}>
          Urungkan
        </button>
      )}
    </div>
  )
}

export default Toast
