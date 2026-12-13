import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

/**
 * Sama seperti useState, tetapi nilainya disimpan di localStorage
 * sehingga tidak hilang saat halaman dimuat ulang.
 */
export function useLocalStorage<T>(kunci: string, nilaiAwal: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
  const [nilai, setNilai] = useState<T>(() => {
    const awal = () => (nilaiAwal instanceof Function ? nilaiAwal() : nilaiAwal)
    try {
      const tersimpan = localStorage.getItem(kunci)
      return tersimpan ? (JSON.parse(tersimpan) as T) : awal()
    } catch {
      return awal()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai))
    } catch {
      // Penyimpanan penuh atau diblokir: aplikasi tetap jalan tanpa menyimpan.
    }
  }, [kunci, nilai])

  return [nilai, setNilai]
}
