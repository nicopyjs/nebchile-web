import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'
import CtaFinal from '@/components/home/CtaFinal'
import { CASOS } from '@/lib/casos'

export const metadata: Metadata = {
  title: 'Casos de éxito',
  description: 'Comunidades que renovaron sus salas de calderas con NEB Chile: problema, solución y resultado.',
}

export default function Casos() {
  return (
    <>
      <PageHeader eyebrow="Resultados" title="Casos de éxito" subtitle="Qué problema tenía cada comunidad, qué hicimos y qué cambió." image="/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20 lg:space-y-28">
        {CASOS.map((c, i) => (
          <section key={c.id} id={c.id} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <Reveal className={i % 2 ? 'lg:order-2' : ''}>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-neb-black">
                <Image src={c.imagen} alt={c.nombre} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neb-gold-ink dark:text-neb-gold mb-3">{c.comuna}</p>
              <h2 className="text-2xl lg:text-4xl font-bold text-neb-black dark:text-white mb-5">{c.nombre}</h2>
              <p className="font-display text-6xl lg:text-7xl font-extrabold tracking-tighter text-neb-gold-ink dark:text-neb-gold leading-none">{c.cifra}</p>
              <p className="mt-2 mb-8 text-gray-600 dark:text-gray-400">{c.cifraDetalle}</p>
              <dl className="space-y-4 border-l-2 border-neb-gold pl-6 mb-8">
                {[['Antes', c.antes], ['Solución', c.solucion], ['Después', c.despues]].map(([t, d]) => (
                  <div key={t}>
                    <dt className="text-sm font-bold uppercase tracking-wider text-neb-black dark:text-white">{t}</dt>
                    <dd className="text-gray-600 dark:text-gray-400 leading-relaxed">{d}</dd>
                  </div>
                ))}
              </dl>
              {c.testimonio && (
                <figure className="rounded-2xl bg-gray-50 dark:bg-neb-dark-surface p-6 mb-8">
                  <blockquote className="text-lg text-gray-800 dark:text-gray-100 leading-relaxed">“{c.testimonio.cita}”</blockquote>
                  <figcaption className="mt-3 text-sm text-gray-600 dark:text-gray-400"><strong>{c.testimonio.autor}</strong> · {c.testimonio.cargo}</figcaption>
                </figure>
              )}
              <Link href={`/noticias/${c.noticia}`} className="group inline-flex items-center gap-2 py-2 font-semibold text-neb-gold-ink dark:text-neb-gold">
                Leer la historia completa <Icon name="arrow" className="w-5 h-5 arrow-slide" />
              </Link>
            </Reveal>
          </section>
        ))}
      </div>
      <CtaFinal />
    </>
  )
}
