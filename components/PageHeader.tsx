import Image from 'next/image'

type Props = { eyebrow: string; title: string; subtitle: string; image: string }

export default function PageHeader({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative overflow-hidden bg-neb-black text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <p className="hero-fade-up flex items-center gap-3 text-neb-gold-ink dark:text-neb-gold text-xs font-bold uppercase tracking-[0.2em] mb-5">
          <span className="w-8 h-px bg-neb-gold" />
          {eyebrow}
        </p>
        <h1 className="hero-fade-up delay-1 text-4xl lg:text-6xl font-extrabold leading-[1.05] max-w-3xl mb-5">{title}</h1>
        <p className="hero-fade-up delay-2 text-lg lg:text-xl text-gray-300 max-w-2xl leading-relaxed">{subtitle}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neb-gold to-transparent" />
    </section>
  )
}
