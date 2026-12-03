import Link from 'next/link'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'
import { CASOS } from '@/lib/casos'

export default function Testimonios() {
  return (
    <section className="py-24 lg:py-28 bg-gray-50 dark:bg-neb-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="flex items-center gap-3 text-neb-gold-ink dark:text-neb-gold-ink dark:text-neb-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-px bg-neb-gold" />
            Testimonios
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-neb-black dark:text-white">Lo que dicen los administradores</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {CASOS.filter((c) => c.testimonio).map((c, i) => (
            <Reveal key={c.id} delay={i * 120}>
              <figure className="h-full flex flex-col rounded-3xl bg-white dark:bg-neb-black border border-gray-200 dark:border-white/10 p-8 lg:p-10">
                <span className="font-display text-7xl leading-[0.6] text-neb-gold-ink dark:text-neb-gold mb-4" aria-hidden="true">“</span>
                <blockquote className="text-xl lg:text-2xl text-neb-black dark:text-white leading-snug mb-8">{c.testimonio!.cita}</blockquote>
                <figcaption className="mt-auto border-t border-gray-200 dark:border-white/10 pt-5">
                  <span className="block font-bold text-neb-black dark:text-white">{c.testimonio!.autor}</span>
                  <span className="block text-sm text-gray-600 dark:text-gray-400">{c.testimonio!.cargo}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Link href="/casos" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-neb-gold px-7 py-4 font-semibold text-neb-black hover:bg-neb-gold-light transition-colors">
          Ver casos de éxito <Icon name="arrow" className="w-5 h-5 arrow-slide" />
        </Link>
      </div>
    </section>
  )
}
