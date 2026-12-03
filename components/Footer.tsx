import Link from 'next/link'
import Image from 'next/image'
import Icon, { type IconName } from './Icon'

const CONTACT: { icon: IconName; label: string; href: string }[] = [
  { icon: 'mail', label: 'servicios@nebchile.cl', href: 'mailto:servicios@nebchile.cl' },
  { icon: 'phone', label: '+56 9 6494 1468', href: 'tel:+56964941468' },
  { icon: 'chat', label: 'WhatsApp', href: 'https://wa.me/56964941468' },
]

const SERVICES = [
  ['Área de Instalaciones', '/servicios/area-de-instalaciones'],
  ['Área de Mantención', '/servicios/area-de-mantencion'],
  ['Renovación de Centrales Térmicas', '/servicios/renovacion-de-centrales-termicas'],
  ['Generación de Proyectos', '/servicios/generacion-de-proyectos'],
]

const COMPANY = [
  ['Quiénes Somos', '/quienes-somos'],
  ['Proyectos', '/proyectos'],
  ['Casos de éxito', '/casos'],
  ['Noticias', '/noticias'],
  ['Contacto', '/contacto'],
  ['Política de Privacidad', '/politica-de-privacidad'],
]

function Column({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neb-gold mb-4">{title}</h2>
      <ul>
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1.5 text-sm text-gray-400 hover:text-white transition-colors">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-black text-white border-t border-white/10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neb-gold to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-10">
          <div>
            <Image src="/Logo NEB Chile oscuro.jpg" alt="NEB Chile" width={140} height={62} className="h-14 w-auto mb-5 mix-blend-lighten" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Ingeniería en climatización para edificios: desde la génesis del proyecto hasta la posventa y mantención.
            </p>
          </div>
          <Column title="Servicios" links={SERVICES} />
          <Column title="Empresa" links={COMPANY} />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neb-gold mb-4">Contacto</h2>
            <ul>
              {CONTACT.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="flex items-center gap-3 py-2 text-sm text-gray-300 hover:text-neb-gold transition-colors">
                    <Icon name={c.icon} className="w-4 h-4 text-neb-gold" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-5">
              {['LinkedIn', 'Facebook', 'Instagram'].map((n) => (
                <a key={n} href={n === 'LinkedIn' ? 'https://www.linkedin.com/company/nebchile' : `https://www.${n.toLowerCase()}.com/nebchile`} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full border border-white/15 text-xs text-gray-300 hover:border-neb-gold hover:text-neb-gold transition-colors">
                  {n}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} NEB Chile SpA. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
