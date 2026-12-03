import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import CtaFinal from '@/components/home/CtaFinal'
import RefaccionCard from '@/components/proyectos/RefaccionCard'
import { OTRAS_REFACCIONES, REFACCIONES, TOTAL_FINALIZADAS } from '@/lib/refacciones'

export const metadata: Metadata = {
  title: 'Renovaciones de centrales térmicas',
  description: 'Antes y después de salas de calderas renovadas por NEB Chile.',
}

export default function Refacciones() {
  return (
    <>
      <PageHeader eyebrow="Portafolio" title="Centrales térmicas renovadas" subtitle={`${TOTAL_FINALIZADAS} proyectos de renovación finalizados. Revisa el antes y el después.`} image="/images/refacciones/tarapaca-1331-despues.jpg" />
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Galería de proyectos</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REFACCIONES.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 100}>
                <RefaccionCard p={p} />
              </Reveal>
            ))}
          </div>
          <h2 className="mt-16 mb-6 text-2xl font-bold text-neb-black dark:text-white">Otros proyectos finalizados</h2>
          <ul className="flex flex-wrap gap-3">
            {OTRAS_REFACCIONES.map((n) => (
              <li key={n} className="rounded-full border border-gray-300 dark:border-white/15 px-5 py-2.5 text-sm text-gray-700 dark:text-gray-200">{n}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaFinal />
    </>
  )
}
