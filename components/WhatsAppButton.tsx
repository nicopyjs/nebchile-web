'use client'
import { useEffect, useRef, useState } from 'react'

/** En celular se esconde al bajar (para no tapar la lectura) y reaparece al subir. */
export default function WhatsAppButton({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(true)
  const last = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const atEnd = window.innerHeight + y >= document.body.scrollHeight - 80
      if (Math.abs(y - last.current) < 8 && !atEnd) return
      setHidden(y < 300 || (y > last.current && !atEnd))
      last.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="https://wa.me/56964941468"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className={`fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 ${hidden ? 'max-md:translate-y-24 max-md:opacity-0 max-md:pointer-events-none' : ''}`}
    >
      {children}
    </a>
  )
}
