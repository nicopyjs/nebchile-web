import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import ObraCard from '@/components/proyectos/ObraCard'
import { EN_EJECUCION, EN_EJECUCION_SIN_FOTO, FINALIZADAS, FINALIZADAS_SIN_FOTO, type Obra } from '@/lib/instalaciones'

export const metadata: Metadata = {
  title: 'Proyectos de Instalación',
  description:
    'Obras en las que NEB Chile instala sistemas de climatización: edificios residenciales y comerciales.',
}

const TODAS = [...EN_EJECUCION, ...EN_EJECUCION_SIN_FOTO, ...FINALIZADAS, ...FINALIZADAS_SIN_FOTO]

const STATS = [
  { value: EN_EJECUCION.length + EN_EJECUCION_SIN_FOTO.length, label: 'Obras adjudicadas y en ejecución' },
  { value: FINALIZADAS.length + FINALIZADAS_SIN_FOTO.length, label: 'Obras finalizadas' },
  { value: new Set(TODAS.map((o) => o.constructora)).size, label: 'Constructoras' },
]

function Seccion({ id, titulo, obras, otras }: { id: string; titulo: string; obras: Obra[]; otras: { nombre: string; constructora: string }[] }) {
  return (
    <section id={id} className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-3xl lg:text-4xl font-bold text-neb-black dark:text-white">{titulo}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {obras.map((o, i) => (
            <Reveal key={o.nombre} delay={(i % 3) * 100}>
              <ObraCard obra={o} />
            </Reveal>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {otras.map((o) => (
            <li key={o.nombre} className="rounded-full border border-gray-300 dark:border-white/15 px-5 py-2.5 text-sm text-gray-700 dark:text-gray-200">
              {o.nombre} <span className="text-gray-500 dark:text-gray-400">· {o.constructora}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function ProyectosInstalaciones() {
  return (
    <>
      <PageHeader eyebrow="Portafolio" title="Proyectos de instalación" subtitle="Climatización en edificios en construcción: extracción, presurización y calefacción." image="/images/general/nebchile-servicios-6.jpg" />

      <section className="bg-neb-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-5xl font-extrabold text-neb-gold tabular-nums mb-2">{s.value}</div>
              <div className="text-sm uppercase tracking-wider text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <Seccion id="en-ejecucion" titulo="En ejecución" obras={EN_EJECUCION} otras={EN_EJECUCION_SIN_FOTO} />
      <div className="bg-gray-50 dark:bg-neb-dark-surface">
        <Seccion id="finalizadas" titulo="Obras finalizadas" obras={FINALIZADAS} otras={FINALIZADAS_SIN_FOTO} />
      </div>

      {/* CTA */}
      <section className="relative py-24 lg:py-32 bg-neb-gold text-neb-black overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-50 pointer-events-none" />
        <div className="absolute top-10 left-10 w-16 h-16 border-l-2 border-t-2 border-neb-black/30 hidden md:block" />
        <div className="absolute bottom-10 right-10 w-16 h-16 border-r-2 border-b-2 border-neb-black/30 hidden md:block" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-px bg-neb-black/50" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-neb-black/70">
                Tu proyecto
              </span>
              <span className="w-10 h-px bg-neb-black/50" />
            </div>
            <h2
              className="text-4xl lg:text-6xl font-extrabold mb-6 leading-[1.05]"
              style={{ textWrap: 'balance' } as React.CSSProperties}
            >
              ¿Quieres ver tu obra
              <br />
              en esta lista?
            </h2>
            <p className="text-neb-black/75 text-lg lg:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Cuéntanos sobre tu proyecto. Te entregamos una propuesta técnica completa con costos
              y plazos certeros.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacto"
                className="group inline-flex items-center justify-center gap-3 bg-neb-black text-white font-bold px-8 py-4 rounded-lg hover:bg-gray-900 transition-all hover:scale-[1.02]"
              >
                Solicitar cotización
                <span className="arrow-slide inline-block">→</span>
              </Link>
              <a
                href="https://wa.me/56964941468"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-white text-neb-black font-bold px-8 py-4 rounded-lg hover:bg-neb-black hover:text-white transition-all hover:scale-[1.02] border-2 border-neb-black"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
