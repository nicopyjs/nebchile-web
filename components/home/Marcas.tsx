import Image from 'next/image'

const MARCAS = ['Anwo', 'Cosmoplas', 'Ariston', 'Immergas', 'Baxi', 'Rinnai', 'NovaClima', 'Winter', 'Sime']

export default function Marcas() {
  return (
    <section className="py-14 bg-white dark:bg-neb-dark-bg border-b border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-xs font-bold uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400 mb-8">
          Marcas con las que trabajamos
        </h2>
        <ul className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {MARCAS.map((name, i) => (
            <li key={name} className="relative h-20 rounded-xl bg-white border border-gray-200 dark:border-transparent">
              <Image src={`/images/general/nebchile-client-${i + 1}.png`} alt={name} fill sizes="130px" className="object-contain p-3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
