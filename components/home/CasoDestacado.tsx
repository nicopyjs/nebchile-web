import Link from 'next/link'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'

export default function CasoDestacado() {
  return (
    <section className="py-24 lg:py-28 bg-white dark:bg-neb-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image src="/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg" alt="Sala de calderas renovada" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="flex items-center gap-3 text-neb-gold-ink dark:text-neb-gold-ink dark:text-neb-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-px bg-neb-gold" />
            Caso de éxito · Santos Dumont
          </p>
          <p className="font-display text-8xl lg:text-9xl font-extrabold leading-none tracking-tighter text-neb-gold-ink dark:text-neb-gold mb-4">37%</p>
          <h2 className="text-2xl lg:text-4xl font-bold text-neb-black dark:text-white leading-tight mb-5">
            de ahorro en el primer mes tras cambiar la sala de calderas
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
            Una renovación bien diseñada mejora la eficiencia y se nota en la cuenta de la comunidad desde el comienzo.
          </p>
          <Link href="/noticias/el-cambio-de-la-sala-de-calderas-de-santos-dumont-genero-ahorro-de-un-37-por-ciento"
            className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-neb-black text-white dark:bg-white dark:text-neb-black font-semibold hover:bg-neb-gold hover:text-neb-black dark:hover:bg-neb-gold transition-colors">
            Leer el caso
            <Icon name="arrow" className="w-5 h-5 arrow-slide" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
