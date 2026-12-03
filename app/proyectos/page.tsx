import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import PageHeader from '@/components/PageHeader'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'
import CtaFinal from '@/components/home/CtaFinal'

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Proyectos de instalación y mantención de climatización realizados por NEB Chile.',
}

const AREAS = [
  { title: 'Renovaciones', desc: 'Antes y después de centrales térmicas.', href: '/proyectos/refacciones', image: '/images/refacciones/santa-elena-1722-despues.jpg' },
  { title: 'Instalaciones', desc: 'Climatización en proyectos en construcción.', href: '/proyectos/instalaciones', image: '/images/posts/53049.png' },
  { title: 'Mantenciones', desc: 'Operación y mantención de salas de calderas.', href: '/proyectos/mantenciones', image: '/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg' },
]

export default function Proyectos() {
  return (
    <>
      <PageHeader eyebrow="Portafolio" title="Nuestros proyectos" subtitle="Edificios donde instalamos, renovamos y mantenemos sistemas de climatización." image="/images/posts/53049.png" />
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {AREAS.map((a, i) => (
            <Reveal key={a.href} delay={i * 120}>
              <Link href={a.href} className="group relative block h-[420px] rounded-3xl overflow-hidden bg-black">
                <Image src={a.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="img-zoom object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 flex items-end justify-between gap-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">{a.title}</h2>
                    <p className="text-gray-300">{a.desc}</p>
                  </div>
                  <span className="shrink-0 w-12 h-12 rounded-full bg-neb-gold text-neb-black flex items-center justify-center">
                    <Icon name="arrow" className="w-5 h-5 arrow-slide" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaFinal />
    </>
  )
}
