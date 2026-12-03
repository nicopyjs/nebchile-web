'use client'
import { useState } from 'react'
import Image from 'next/image'
import Icon from '@/components/Icon'
import type { Obra } from '@/lib/instalaciones'

const boton = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center rounded-full bg-black/65 text-white backdrop-blur hover:bg-neb-gold hover:text-neb-black transition-colors'

export default function ObraCard({ obra }: { obra: Obra }) {
  const [i, setI] = useState(0)
  const total = obra.fotos.length
  const mover = (paso: number) => setI((i + paso + total) % total)

  return (
    <article className="h-full overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-neb-black">
      <div className="relative aspect-[4/3] bg-black">
        <Image key={obra.fotos[i]} src={obra.fotos[i]} alt={`${obra.nombre}, foto ${i + 1} de ${total}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        {obra.constructora && <span className="absolute top-3 right-3 rounded-md bg-neb-gold px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-neb-black">{obra.constructora}</span>}
        {total > 1 && (
          <>
            <button type="button" onClick={() => mover(-1)} aria-label={`Foto anterior de ${obra.nombre}`} className={`${boton} left-3`}>
              <Icon name="arrow" className="w-5 h-5 rotate-180" />
            </button>
            <button type="button" onClick={() => mover(1)} aria-label={`Foto siguiente de ${obra.nombre}`} className={`${boton} right-3`}>
              <Icon name="arrow" className="w-5 h-5" />
            </button>
            <span aria-live="polite" className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs tabular-nums text-white">{i + 1} / {total}</span>
          </>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-neb-black dark:text-white">{obra.nombre}</h3>
        {obra.detalle && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{obra.detalle}</p>}
        {obra.pisos && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{obra.pisos} · {obra.deptos} departamentos</p>}
        {obra.sistemas && <p className="mt-3 border-t border-gray-100 dark:border-white/10 pt-3 text-sm text-gray-600 dark:text-gray-400">{obra.sistemas}</p>}
      </div>
    </article>
  )
}
