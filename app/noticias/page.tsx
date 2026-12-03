import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import PageHeader from '@/components/PageHeader'
import Icon from '@/components/Icon'
import NoticiasList from '@/components/NoticiasList'
import { getPosts, formatDate } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Noticias',
  description: 'Últimas noticias, proyectos y guías de NEB Chile.',
}

function categoria(slug: string) {
  if (/^(neb-educa|guia-|que-es-)/.test(slug)) return 'NEB Educa'
  if (/^(espiritu-|tiki-|primeros-|liderazgo|la-prevencion|la-razon|consolidacion|desarrollo|asi-vemos|nuevos-conocimientos)|capacitacion|capacitaciones|celebra|administracion|administración|planeta|alianza/.test(slug)) return 'Equipo'
  return 'Proyectos'
}

export default function Noticias() {
  const [destacada, ...resto] = getPosts()

  return (
    <>
      <PageHeader eyebrow="Actualidad" title="Noticias" subtitle="Proyectos, guías y novedades de NEB Chile." image="/images/posts/53049.png" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {destacada && (
          <Link href={`/noticias/${destacada.slug}`} className="group grid lg:grid-cols-2 mb-14 rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-neb-dark-surface hover:border-neb-gold transition-colors">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
              {destacada.featuredImage && <Image src={destacada.featuredImage} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="img-zoom object-cover" />}
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neb-gold-ink dark:text-neb-gold mb-4">Lo más reciente · {formatDate(destacada.date)}</p>
              <h2 className="text-2xl lg:text-4xl font-bold leading-tight text-neb-black dark:text-white mb-6">{destacada.title}</h2>
              <span className="inline-flex items-center gap-2 font-semibold text-neb-gold-ink dark:text-neb-gold">
                Leer noticia <Icon name="arrow" className="w-5 h-5 arrow-slide" />
              </span>
            </div>
          </Link>
        )}

        <NoticiasList posts={resto.map(({ slug, title, date, featuredImage }) => ({ slug, title, date, featuredImage, category: categoria(slug) }))} />
      </div>
    </>
  )
}
