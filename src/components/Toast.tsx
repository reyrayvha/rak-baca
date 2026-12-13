import { useEffect } from 'react'

interface ToastProps {
  pesan: string
  onUrungkan?: () => void
  onTutup: () => void
  /** Lama toast tampil, dalam milidetik. */
  durasi?: number
}

/** Pemberitahuan singkat di bawah layar, dengan tombol Urungkan. */
function Toast({ pesan, onUrungkan, onTutup, durasi = 6000 }: ToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onTutup, durasi)
    return () => window.clearTimeout(timer)
  }, [pesan, onTutup, durasi])

  return (
    <div className="toast" role="status">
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
