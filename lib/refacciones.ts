// Proyectos finalizados, fotos tomadas de la unidad compartida REFACCIONES
export type Refaccion = { slug: string; nombre: string; anio: number; despues: string; antes?: string; caso?: string }

export const TOTAL_FINALIZADAS = 30

export const REFACCIONES: Refaccion[] = [
  {
    "slug": "santa-elena-1722",
    "nombre": "Santa Elena 1722",
    "anio": 2025,
    "despues": "/images/refacciones/santa-elena-1722-despues.jpg",
    "antes": "/images/refacciones/santa-elena-1722-antes.jpg"
  },
  {
    "slug": "san-isidro-345",
    "nombre": "San Isidro 345",
    "anio": 2025,
    "despues": "/images/refacciones/san-isidro-345-despues.jpg",
    "antes": "/images/refacciones/san-isidro-345-antes.jpg"
  },
  {
    "slug": "tarapaca-1331",
    "nombre": "Tarapacá 1331",
    "anio": 2025,
    "despues": "/images/refacciones/tarapaca-1331-despues.jpg",
    "antes": "/images/refacciones/tarapaca-1331-antes.jpg"
  },
  {
    "slug": "hernando-de-aguirre-329",
    "nombre": "Hernando de Aguirre 329",
    "anio": 2025,
    "despues": "/images/refacciones/hernando-de-aguirre-329-despues.jpg",
    "antes": "/images/refacciones/hernando-de-aguirre-329-antes.jpg"
  },
  {
    "slug": "claudio-gay-2440",
    "nombre": "Claudio Gay 2440",
    "anio": 2025,
    "despues": "/images/refacciones/claudio-gay-2440-despues.jpg",
    "antes": "/images/refacciones/claudio-gay-2440-antes.jpg"
  },
  {
    "slug": "victor-rae-5911",
    "nombre": "Víctor Rae 5911",
    "anio": 2025,
    "despues": "/images/refacciones/victor-rae-5911-despues.jpg",
    "caso": "victor-rae",
    "antes": "/images/refacciones/victor-rae-5911-antes.jpg"
  },
  {
    "slug": "mencia-de-los-nidos-1111",
    "nombre": "Mencía de los Nidos 1111",
    "anio": 2025,
    "despues": "/images/refacciones/mencia-de-los-nidos-1111-despues.jpg",
    "antes": "/images/refacciones/mencia-de-los-nidos-1111-antes.jpg"
  },
  {
    "slug": "presidente-balmaceda-2150",
    "nombre": "Av. Presidente Balmaceda 2150",
    "anio": 2025,
    "despues": "/images/refacciones/presidente-balmaceda-2150-despues.jpg",
    "antes": "/images/refacciones/presidente-balmaceda-2150-antes.jpg"
  },
  {
    "slug": "las-hortensias-2733",
    "nombre": "Las Hortensias 2733",
    "anio": 2025,
    "despues": "/images/refacciones/las-hortensias-2733-despues.jpg",
    "antes": "/images/refacciones/las-hortensias-2733-antes.jpg"
  },
  {
    "slug": "jose-domingo-canas-705",
    "nombre": "Av. José Domingo Cañas 705",
    "anio": 2024,
    "despues": "/images/refacciones/jose-domingo-canas-705-despues.jpg"
  },
  {
    "slug": "amapolas-5565",
    "nombre": "Amapolas 5565",
    "anio": 2024,
    "despues": "/images/refacciones/amapolas-5565-despues.jpg"
  },
  {
    "slug": "fontana-rosa-7106",
    "nombre": "Fontana Rosa 7106",
    "anio": 2024,
    "despues": "/images/refacciones/fontana-rosa-7106-despues.jpg",
    "antes": "/images/refacciones/fontana-rosa-7106-antes.jpg"
  },
  {
    "slug": "ricardo-lyon-1280",
    "nombre": "Ricardo Lyon 1280",
    "anio": 2024,
    "despues": "/images/refacciones/ricardo-lyon-1280-despues.jpg",
    "antes": "/images/refacciones/ricardo-lyon-1280-antes.jpg"
  },
  {
    "slug": "santa-elena",
    "nombre": "Santa Elena",
    "anio": 2024,
    "despues": "/images/refacciones/santa-elena-despues.jpg",
    "antes": "/images/refacciones/santa-elena-antes.jpg"
  },
  {
    "slug": "padre-orellana",
    "nombre": "Padre Orellana",
    "anio": 2024,
    "despues": "/images/refacciones/padre-orellana-despues.jpg",
    "antes": "/images/refacciones/padre-orellana-antes.jpg"
  },
  {
    "slug": "neo-escandinavia-240",
    "nombre": "NEO · Escandinavia 240",
    "anio": 2024,
    "despues": "/images/refacciones/neo-escandinavia-240-despues.jpg",
    "antes": "/images/refacciones/neo-escandinavia-240-antes.jpg"
  },
  {
    "slug": "santos-dumont-815",
    "nombre": "Santos Dumont 815",
    "anio": 2024,
    "despues": "/images/posts/Captura_de_pantalla_2025-01-15_a_la(s)_5.19.56_p._m..jpg",
    "caso": "santos-dumont",
    "antes": "/images/refacciones/santos-dumont-815-antes.jpg"
  },
  {
    "slug": "prados-de-la-sierra-014",
    "nombre": "Prados de la Sierra 014",
    "anio": 2023,
    "despues": "/images/refacciones/prados-de-la-sierra-014-despues.jpg",
    "antes": "/images/refacciones/prados-de-la-sierra-014-antes.jpg"
  }
]

// Finalizados sin una foto clara del resultado
export const OTRAS_REFACCIONES = [
  'Av. El Bosque 557', 'Av. Ejército Libertador 650', 'Coronel 2316', 'Almirante Latorre 498',
  'Espoz 4300', 'Mosqueto 429', 'Echeñique 5819', 'Américo Vespucio Norte 1506',
  'Boulevard Viña', 'Bomberos de Talagante', 'Vespucio 1835 (Punto Cardinal)', 'Santa Magdalena',
]
