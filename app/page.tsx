import type { Metadata } from 'next'
import HeroCarousel from '@/components/HeroCarousel'
import Testimonios from '@/components/home/Testimonios'
import StatsStrip from '@/components/home/StatsStrip'
import ServiciosGrid from '@/components/home/ServiciosGrid'
import NoticiasGrid from '@/components/home/NoticiasGrid'
import CtaFinal from '@/components/home/CtaFinal'
import Marcas from '@/components/home/Marcas'
import CasoDestacado from '@/components/home/CasoDestacado'
import Proceso from '@/components/home/Proceso'

export const metadata: Metadata = {
  title: 'NEB Chile | Ingeniería en Climatización',
  description:
    'NEB Chile es una empresa que se dedica al rubro de la instalación de Manejo de aire y Climatización en los edificios.',
}

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <StatsStrip />
      <Marcas />
      <ServiciosGrid />
      <CasoDestacado />
      <Testimonios />
      <Proceso />
      <NoticiasGrid />
      <CtaFinal />
    </>
  )
}
