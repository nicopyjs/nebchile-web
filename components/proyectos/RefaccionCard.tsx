'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Icon from '@/components/Icon'
import type { Refaccion } from '@/lib/refacciones'

export default function RefaccionCard({ p }: { p: Refaccion }) {
  const [antes, setAntes] = useState(false)
  const verAntes = antes && !!p.antes

  return (
    <article className="h-full overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-neb-dark-surface">
      <div className="relative aspect-[4/5] bg-gray-100 dark:bg-black">
        <Image src={p.despues} alt={`Sala de calderas de ${p.nombre} después de la renovación`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        {p.antes && (
          <Image src={p.antes} alt={verAntes ? `Sala de calderas de ${p.nombre} antes de la renovación` : ''} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={`object-cover transition-opacity duration-500 ${verAntes ? 'opacity-100' : 'opacity-0'}`} />
        )}
        {p.antes && (
          <div role="group" aria-label={`Comparar fotos de ${p.nombre}`} className="absolute left-3 bottom-3 flex gap-1 rounded-full bg-black/75 p-1 backdrop-blur">
            {[true, false].map((v) => (
              <button key={String(v)} type="button" aria-pressed={antes === v} onClick={() => setAntes(v)} className={`min-h-[44px] rounded-full px-4 text-sm font-semibold transition-colors ${antes === v ? 'bg-neb-gold text-neb-black' : 'text-white hover:bg-white/15'}`}>
                {v ? 'Antes' : 'Después'}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 p-5">
        <h3 className="font-bold text-neb-black dark:text-white">{p.nombre}</h3>
        {p.caso && (
          <Link href={`/casos#${p.caso}`} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-neb-gold-ink dark:text-neb-gold hover:underline">
            Ver caso
            <Icon name="arrow" className="w-4 h-4" />
          </Link>
        )}
      </div>
    </article>
  )
}
