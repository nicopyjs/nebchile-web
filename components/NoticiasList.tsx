'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import { formatDate } from '@/lib/format'

export type NoticiaItem = { slug: string; title: string; date: string; featuredImage: string; category: string }

const CATEGORIAS = ['Todas', 'Proyectos', 'NEB Educa', 'Equipo']
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function NoticiasList({ posts }: { posts: NoticiaItem[] }) {
  const [cat, setCat] = useState('Todas')
  const [q, setQ] = useState('')
  const lista = posts.filter((p) => (cat === 'Todas' || p.category === cat) && normalizar(p.title).includes(normalizar(q.trim())))

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {CATEGORIAS.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${cat === c ? 'bg-neb-gold border-neb-gold text-neb-black' : 'border-gray-300 dark:border-white/15 text-gray-700 dark:text-gray-200 hover:border-neb-gold'}`}>
              {c}
            </button>
          ))}
        </div>
        <label className="relative block md:w-80">
          <span className="sr-only">Buscar noticias</span>
          <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar noticias…"
            className="w-full rounded-full border border-gray-300 dark:border-white/15 bg-white dark:bg-black/40 py-3 pl-12 pr-4 text-base focus:outline-none focus:border-neb-gold focus:ring-2 focus:ring-neb-gold/40" />
        </label>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6" aria-live="polite">
        {lista.length === 0 ? 'No encontramos noticias con ese criterio.' : `${lista.length} ${lista.length === 1 ? 'noticia' : 'noticias'}`}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {lista.map((post) => (
          <Link key={post.slug} href={`/noticias/${post.slug}`} className="group card-lift flex flex-col rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-neb-dark-surface hover:border-neb-gold hover:shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden bg-neb-black">
              {post.featuredImage && <Image src={post.featuredImage} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="img-zoom object-cover" />}
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{post.category} · {formatDate(post.date)}</p>
              <h2 className="font-bold text-lg leading-snug text-gray-900 dark:text-gray-100 line-clamp-3 mb-5">{post.title}</h2>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-neb-gold-ink dark:text-neb-gold">
                Leer más <Icon name="arrow" className="w-4 h-4 arrow-slide" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
