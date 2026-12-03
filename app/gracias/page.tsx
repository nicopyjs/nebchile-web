import type { Metadata } from 'next'
import Link from 'next/link'
import Icon from '@/components/Icon'

export const metadata: Metadata = { title: 'Mensaje enviado' }

export default function Gracias() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md">
        <div className="hero-fade-up mx-auto mb-8 w-20 h-20 rounded-full bg-neb-gold text-neb-black flex items-center justify-center">
          <Icon name="check" className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-extrabold text-neb-black dark:text-white mb-4">¡Mensaje enviado!</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-10">Gracias por contactarnos. Te responderemos a la brevedad.</p>
        <Link href="/" className="inline-block rounded-full bg-neb-gold px-8 py-4 font-semibold text-neb-black hover:bg-neb-gold-light transition-colors">
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
