import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import Icon, { type IconName } from '@/components/Icon'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contáctanos para solicitar una cotización o más información sobre nuestros servicios.',
}

const field =
  'w-full rounded-xl border border-gray-300 dark:border-white/15 bg-white dark:bg-black/40 px-4 py-3.5 text-base text-gray-900 dark:text-gray-100 transition-colors focus:outline-none focus:border-neb-gold focus:ring-2 focus:ring-neb-gold/40'
const label = 'block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2'

const CANALES: { icon: IconName; title: string; value: string; href: string }[] = [
  { icon: 'chat', title: 'WhatsApp', value: 'Escríbenos directamente', href: 'https://wa.me/56964941468' },
  { icon: 'phone', title: 'Teléfono', value: '+56 9 6494 1468', href: 'tel:+56964941468' },
  { icon: 'mail', title: 'Correo', value: 'servicios@nebchile.cl', href: 'mailto:servicios@nebchile.cl' },
]

export default function Contacto() {
  return (
    <>
      <PageHeader eyebrow="Contacto" title="Conversemos sobre tu proyecto" subtitle="Cuéntanos qué necesitas y te respondemos a la brevedad." image="/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-14">
        <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-neb-dark-surface p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-neb-black dark:text-white mb-2">Solicita una cotización</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">Los campos con * son obligatorios.</p>

          <form action="https://formsubmit.co/servicios@nebchile.cl" method="POST" className="grid sm:grid-cols-2 gap-5">
            <input type="hidden" name="_subject" value="Nuevo contacto desde nebchile.cl" />
            <input type="hidden" name="_next" value="https://nebchile-web.pages.dev/gracias" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div>
              <label htmlFor="nombre" className={label}>Nombre *</label>
              <input id="nombre" name="nombre" type="text" autoComplete="name" required className={field} />
            </div>
            <div>
              <label htmlFor="email" className={label}>Correo electrónico *</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={field} />
            </div>
            <div>
              <label htmlFor="telefono" className={label}>Teléfono</label>
              <input id="telefono" name="telefono" type="tel" autoComplete="tel" className={field} />
            </div>
            <div>
              <label htmlFor="servicio" className={label}>Servicio de interés</label>
              <select id="servicio" name="servicio" className={field}>
                <option value="">Selecciona un servicio</option>
                <option value="instalaciones">Área de Instalaciones</option>
                <option value="mantencion">Área de Mantención</option>
                <option value="renovacion">Renovación de Centrales Térmicas</option>
                <option value="proyectos">Generación de Proyectos</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="mensaje" className={label}>Mensaje *</label>
              <textarea id="mensaje" name="mensaje" rows={5} required className={`${field} resize-y`} />
            </div>
            <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-3 rounded-full bg-neb-gold py-4 font-semibold text-neb-black hover:bg-neb-gold-light transition-colors">
              Enviar mensaje
              <Icon name="arrow" />
            </button>
          </form>
        </div>

        <aside>
          <h2 className="text-2xl font-bold text-neb-black dark:text-white mb-6">También puedes</h2>
          <ul className="space-y-4">
            {CANALES.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="group flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-white/10 p-5 hover:border-neb-gold transition-colors">
                  <span className="w-12 h-12 shrink-0 rounded-xl bg-neb-gold/15 text-neb-gold-ink dark:text-neb-gold flex items-center justify-center">
                    <Icon name={c.icon} className="w-6 h-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">{c.title}</span>
                    <span className="block font-semibold text-gray-900 dark:text-white break-words">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-3 text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Síguenos</h3>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nebchile' },
              { label: 'Facebook', href: 'https://www.facebook.com/nebchile' },
              { label: 'Instagram', href: 'https://www.instagram.com/nebchile' },
            ].map((r) => (
              <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-gray-300 dark:border-white/15 px-5 py-3 text-sm text-gray-700 dark:text-gray-200 hover:border-neb-gold transition-colors">
                {r.label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </>
  )
}
