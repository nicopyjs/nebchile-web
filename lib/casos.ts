// Datos y citas tomados textualmente de las noticias publicadas en content/posts
export type Caso = {
  id: string
  nombre: string
  comuna: string
  cifra: string
  cifraDetalle: string
  antes: string
  solucion: string
  despues: string
  imagen: string
  noticia: string
  testimonio?: { cita: string; autor: string; cargo: string }
}

export const CASOS: Caso[] = [
  {
    id: 'santa-magdalena',
    nombre: 'Edificio Santa Magdalena',
    comuna: 'Providencia',
    cifra: '24–28%',
    cifraDetalle: 'menos consumo de gas (enero a marzo, según rendición de cuentas de 2023)',
    antes: 'Caldera de 1956 con cortes en el suministro de agua caliente y mayor consumo de gas por obsolescencia.',
    solucion: 'Cambio de la sala de calderas y mejora del sistema de recirculación del edificio.',
    despues: 'Agua caliente disponible 24/7, menor consumo y mucho más espacio libre en el subterráneo.',
    imagen: '/images/general/SANTA-MAGDALENA.jpg',
    noticia: 'otro-caso-de-exito-que-enorgullece-a-neb-chile-santa-magdalena',
    testimonio: {
      cita: 'La mejor tecnología nos lleva al ahorro del consumo y eso nos ha ocurrido con NEB Chile.',
      autor: 'Rodrigo Rosselot',
      cargo: 'Administrador, edificio Santa Magdalena',
    },
  },
  {
    id: 'dimension-nunoa',
    nombre: 'Condominio Dimensión Ñuñoa',
    comuna: 'Ñuñoa',
    cifra: '24 h',
    cifraDetalle: 'agua caliente a la hora que los vecinos la necesiten',
    antes: 'Problemas constantes de agua caliente y presión desde la entrega del condominio en 2019.',
    solucion: 'Instalación de intercambiadores de calor.',
    despues: 'El agua caliente llegó a todos los departamentos y mejoró la calidad de vida de la comunidad.',
    imagen: '/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.09.37_p._m..png',
    noticia: 'los-intercambiadores-de-calor-de-neb-fueron-la-mejor-solucion',
    testimonio: {
      cita: 'NEB Chile actúa rápidamente, da soluciones. Hoy en día, eso es muy difícil de encontrar.',
      autor: 'Gloria Cartes',
      cargo: 'Administradora, condominio Dimensión Ñuñoa',
    },
  },
  {
    id: 'santos-dumont',
    nombre: 'Edificio Santos Dumont',
    comuna: 'Recoleta',
    cifra: '37%',
    cifraDetalle: 'de ahorro en gas en el primer mes después del cambio',
    antes: 'Calderas antiguas, filtraciones, problemas de agua caliente e intercambiadores mal instalados.',
    solucion: 'Recambio de la sala de calderas, partiendo por los intercambiadores de calor.',
    despues: 'Consumo de gas significativamente menor frente al mismo mes del año anterior.',
    imagen: '/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg',
    noticia: 'el-cambio-de-la-sala-de-calderas-de-santos-dumont-genero-ahorro-de-un-37-por-ciento',
  },
  {
    id: 'victor-rae',
    nombre: 'Comunidad Víctor Rae',
    comuna: '8 pisos · 19 departamentos',
    cifra: '100%',
    cifraDetalle: 'de la sala de calderas renovada y certificada',
    antes: 'Sistema de calderas presurizadas, filtraciones y componentes deteriorados.',
    solucion: 'Migración a calderas de condensación Bosch, recambio de componentes y certificación de la sala.',
    despues: 'Una sala ordenada y segura, con mayor eficiencia y tranquilidad operativa.',
    imagen: '/images/posts/unwatermarked_Gemini_Generated_Image_ruf9v9ruf9v9ruf9.jpg',
    noticia: 'renovacion-victor-rae',
  },
]
