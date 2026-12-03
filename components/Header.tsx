'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'
import Icon from './Icon'

const NAV = [
  { label: 'Inicio', href: '/' },
  { label: 'Quiénes Somos', href: '/quienes-somos' },
  {
    label: 'Servicios',
    href: '/servicios',
    children: [
      { label: 'Área de Instalaciones', href: '/servicios/area-de-instalaciones' },
      { label: 'Área de Mantención', href: '/servicios/area-de-mantencion' },
      { label: 'Renovación de Centrales Térmicas', href: '/servicios/renovacion-de-centrales-termicas' },
      { label: 'Generación de Proyectos', href: '/servicios/generacion-de-proyectos' },
    ],
  },
  {
    label: 'Proyectos',
    href: '/proyectos',
    children: [
      { label: 'Instalaciones', href: '/proyectos/instalaciones' },
      { label: 'Mantenciones', href: '/proyectos/mantenciones' },
      { label: 'Renovaciones', href: '/proyectos/refacciones' },
      { label: 'Casos de éxito', href: '/casos' },
    ],
  },
  { label: 'Noticias', href: '/noticias' },
  { label: 'Contacto', href: '/contacto' },
]

function ThemeButton() {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      className="w-11 h-11 inline-flex items-center justify-center rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
      aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === 'dark' ? (
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.4-6.4l-.7.7M6.3 17.7l-.7.7m12.1 0l-.7-.7M6.3 6.3l-.7-.7M12 8a4 4 0 100 8 4 4 0 000-8z" />
        ) : (
          <path d="M20.4 15.4A9 9 0 018.6 3.6 9 9 0 1020.4 15.4z" />
        )}
      </svg>
    </button>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-black/85 border-gray-200 dark:border-white/10 shadow-lg shadow-black/5'
          : 'bg-white dark:bg-black border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
          <Link href="/" className="flex-shrink-0" aria-label="NEB Chile, ir al inicio">
            <Image src="/images/general/nebchile-logo-1.png" alt="" width={160} height={56} className="h-11 w-auto block dark:hidden" priority />
            <Image src="/Logo NEB Chile oscuro.jpg" alt="" width={160} height={71} className="h-12 w-auto hidden dark:block dark:mix-blend-lighten" priority />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Principal">
            {NAV.filter((i) => i.href !== '/contacto').map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`relative inline-flex items-center gap-1 px-3.5 py-3 text-sm font-medium rounded-md transition-colors hover:text-neb-gold-ink dark:hover:text-neb-gold ${
                    isActive(item.href) ? 'text-neb-black dark:text-white' : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {item.label}
                  {item.children && <Icon name="chevron" className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />}
                  <span className={`absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-neb-gold transition-transform duration-300 ${isActive(item.href) ? 'scale-x-100' : 'scale-x-0'}`} />
                </Link>
                {item.children && (
                  <div className="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200">
                    <div className="p-2 rounded-2xl bg-white dark:bg-neb-dark-surface border border-gray-200 dark:border-white/10 shadow-2xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-sm text-gray-700 dark:text-gray-200 hover:bg-neb-gold/10 transition-colors"
                        >
                          {child.label}
                          <Icon name="arrow" className="w-4 h-4 text-neb-gold" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <span className="ml-2">
              <ThemeButton />
            </span>
            <Link href="/contacto" className="ml-2 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neb-gold text-neb-black text-sm font-semibold hover:bg-neb-gold-light transition-colors">
              Cotizar proyecto
              <Icon name="arrow" className="w-4 h-4" />
            </Link>
          </nav>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeButton />
            <button
              type="button"
              className="w-11 h-11 inline-flex items-center justify-center text-gray-800 dark:text-gray-100"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            >
              <Icon name={open ? 'close' : 'menu'} className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav id="menu-movil" aria-label="Principal" className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white dark:bg-black border-t border-gray-200 dark:border-white/10 px-4 py-4">
          {NAV.map((item) => (
            <div key={item.href} className="border-b border-gray-100 dark:border-white/5 py-1">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 font-semibold ${isActive(item.href) ? 'text-neb-gold-ink dark:text-neb-gold' : 'text-gray-800 dark:text-gray-100'}`}
              >
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link key={child.href} href={child.href} onClick={() => setOpen(false)} className="block py-3 pl-4 text-sm text-gray-600 dark:text-gray-400">
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  )
}
