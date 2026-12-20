import { useEffect } from 'react'

/** Tarayıcı sekmesinin başlığını sayfaya göre ayarlar: "Sepetim · Ayraç". */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Ayraç` : 'Ayraç - Kitapçı'
  }, [title])
}
