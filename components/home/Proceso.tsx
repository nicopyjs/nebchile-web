import Reveal from '@/components/Reveal'
import Icon, { type IconName } from '@/components/Icon'

const PASOS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'search', title: 'Visita y diagnóstico', desc: 'Revisamos en terreno el estado de tu sala de calderas y sus redes.' },
  { icon: 'clipboard', title: 'Propuesta clara', desc: 'Te entregamos una solución con costos y plazos certeros.' },
  { icon: 'wrench', title: 'Ejecución', desc: 'Instalamos o renovamos, desde la ingeniería hasta la entrega final.' },
  { icon: 'shield', title: 'Posventa y mantención', desc: 'Acompañamos la operación para que el sistema siga rindiendo.' },
]

export default function Proceso() {
  return (
    <section className="relative py-24 lg:py-28 bg-neb-black text-white overflow-hidden">
      <div className="absolute inset-0 pattern-grid-dark pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="flex items-center gap-3 text-neb-gold-ink dark:text-neb-gold text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-8 h-px bg-neb-gold" />
            Cómo trabajamos
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Un solo equipo, de principio a fin</h2>
        </Reveal>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PASOS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 120} className="h-full">
                <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-12 h-12 rounded-xl bg-neb-gold text-neb-black flex items-center justify-center">
                      <Icon name={p.icon} className="w-6 h-6" />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-white/15" aria-hidden="true">0{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
