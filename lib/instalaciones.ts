// Obras de la unidad compartida INSTALACIONES. Para mover una obra de estado, cambiarla de lista.
export type Obra = { nombre: string; constructora?: string; fotos: string[]; pisos?: string; deptos?: string; sistemas?: string; detalle?: string }
type ObraSinFoto = { nombre: string; constructora: string }

export const EN_EJECUCION: Obra[] = [
  {
    "nombre": "Alto San Damián",
    "constructora": "Siena",
    "fotos": [
      "/images/instalaciones/alto-san-damian-1.jpg",
      "/images/instalaciones/alto-san-damian-2.jpg",
      "/images/instalaciones/alto-san-damian-3.jpg",
      "/images/instalaciones/alto-san-damian-4.jpg"
    ]
  },
  {
    "nombre": "Eco Florida",
    "constructora": "ICF",
    "fotos": [
      "/images/instalaciones/eco-florida-1.jpg"
    ]
  },
  {
    "nombre": "Lo Ovalle",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/lo-ovalle-1.jpg",
      "/images/instalaciones/lo-ovalle-2.jpg",
      "/images/instalaciones/lo-ovalle-3.jpg"
    ]
  },
  {
    "nombre": "Las Verbenas",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/las-verbenas-1.jpg",
      "/images/instalaciones/las-verbenas-2.jpg",
      "/images/instalaciones/las-verbenas-3.jpg"
    ]
  }
]

export const EN_EJECUCION_SIN_FOTO: ObraSinFoto[] = [
  {
    "nombre": "Seminario",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Movem",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Habitacional Lira",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Chamisero",
    "constructora": "Altius"
  },
  {
    "nombre": "Manuel Montt",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Edificio Kennedy",
    "constructora": "Oval"
  },
  {
    "nombre": "Vespucio Torre G",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Gastón Despouy",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Walker Martínez Torre A",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Chicureo Townhouse",
    "constructora": "Altius"
  },
  {
    "nombre": "San Joaquín",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Av. España",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Martín de Solier",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Macul Coipue",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Mercado Providencia",
    "constructora": "Altius"
  },
  {
    "nombre": "Condominio La Fuente",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Lira IV",
    "constructora": "Maestra"
  },
  {
    "nombre": "Serrano (Puerto Montt)",
    "constructora": "Maestra"
  }
]

export const FINALIZADAS: Obra[] = [
  {
    "nombre": "Vespucio Macul Torre E",
    "constructora": "Santolaya",
    "pisos": "23 + cubierta + 2 subt.",
    "deptos": "247",
    "sistemas": "Extracción de baños, extracción de subterráneos y presurización.",
    "fotos": [
      "/images/general/VESPUCIO-MACUL-TORRE-E-1.jpg",
      "/images/instalaciones/vespucio-macul-torre-e-1.jpg",
      "/images/instalaciones/vespucio-macul-torre-e-2.jpg"
    ]
  },
  {
    "nombre": "Buzeta",
    "constructora": "Santolaya",
    "pisos": "19 + cubierta + 2 subt.",
    "deptos": "234",
    "sistemas": "Extracción de baños, cocinas, subterráneos y presurización.",
    "fotos": [
      "/images/general/BUZETA.jpg",
      "/images/instalaciones/buzeta-1.jpg",
      "/images/instalaciones/buzeta-2.jpg",
      "/images/instalaciones/buzeta-3.jpg"
    ]
  },
  {
    "nombre": "Argomedo",
    "constructora": "Santa Fe",
    "pisos": "12 + cubierta + 2 subt.",
    "deptos": "177",
    "sistemas": "Extracción de baños, cocinas, subterráneos y presurización.",
    "fotos": [
      "/images/general/ARGOMEDO.jpg",
      "/images/instalaciones/argomedo-1.jpg",
      "/images/instalaciones/argomedo-2.jpg"
    ]
  },
  {
    "nombre": "Colón",
    "constructora": "Santa Fe",
    "pisos": "14 + cubierta + 3 subt.",
    "deptos": "52",
    "sistemas": "Extracción y presurización + calefacción a 1 departamento.",
    "fotos": [
      "/images/general/COLON.jpg",
      "/images/instalaciones/colon-1.jpg",
      "/images/instalaciones/colon-2.jpg",
      "/images/instalaciones/colon-3.jpg"
    ]
  },
  {
    "nombre": "Las Tranqueras",
    "constructora": "Santolaya",
    "pisos": "9 + cubierta + 4 subt.",
    "deptos": "95",
    "sistemas": "Extracción de baños, cocinas, subterráneos y presurización.",
    "fotos": [
      "/images/general/LAS-TRANQUERAS.jpg",
      "/images/instalaciones/las-tranqueras-1.jpg"
    ]
  },
  {
    "nombre": "Plaza Costanera",
    "constructora": "Fortaleza",
    "fotos": [
      "/images/instalaciones/plaza-costanera-1.jpg",
      "/images/instalaciones/plaza-costanera-2.jpg",
      "/images/instalaciones/plaza-costanera-3.jpg",
      "/images/instalaciones/plaza-costanera-4.jpg"
    ]
  },
  {
    "nombre": "Christiensen",
    "constructora": "Siena",
    "fotos": [
      "/images/general/CHRISTIENSEN.jpg",
      "/images/instalaciones/christiensen-1.jpg",
      "/images/instalaciones/christiensen-2.jpg",
      "/images/instalaciones/christiensen-3.jpg",
      "/images/instalaciones/christiensen-4.jpg"
    ]
  },
  {
    "nombre": "Santa Cristina",
    "constructora": "Siena",
    "fotos": [
      "/images/general/SANTA-CRISTINA.jpg",
      "/images/instalaciones/santa-cristina-1.jpg",
      "/images/instalaciones/santa-cristina-2.jpg",
      "/images/instalaciones/santa-cristina-3.jpg",
      "/images/instalaciones/santa-cristina-4.jpg"
    ]
  },
  {
    "nombre": "Club Hípico Toesca",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/club-hipico-toesca-1.jpg",
      "/images/instalaciones/club-hipico-toesca-2.jpg",
      "/images/instalaciones/club-hipico-toesca-3.jpg",
      "/images/instalaciones/club-hipico-toesca-4.jpg"
    ]
  },
  {
    "nombre": "Suecia",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/suecia-1.jpg",
      "/images/instalaciones/suecia-2.jpg",
      "/images/instalaciones/suecia-3.jpg"
    ]
  },
  {
    "nombre": "Millalongo",
    "constructora": "Siena",
    "fotos": [
      "/images/instalaciones/millalongo-1.jpg",
      "/images/instalaciones/millalongo-2.jpg"
    ]
  },
  {
    "nombre": "Cerrillos III",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/cerrillos-iii-1.jpg",
      "/images/instalaciones/cerrillos-iii-2.jpg"
    ]
  },
  {
    "nombre": "Lincoyán",
    "constructora": "Santolaya",
    "fotos": [
      "/images/general/LINCOYAN-2.jpg",
      "/images/instalaciones/lincoyan-1.jpg",
      "/images/instalaciones/lincoyan-2.jpg"
    ]
  },
  {
    "nombre": "Eco Quilín I",
    "constructora": "ICF",
    "fotos": [
      "/images/general/ECO-QUILIN-I.jpg",
      "/images/instalaciones/eco-quilin-i-1.jpg",
      "/images/instalaciones/eco-quilin-i-2.jpg"
    ]
  },
  {
    "nombre": "Las Condes",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/las-condes-1.jpg"
    ]
  },
  {
    "nombre": "Fray Montalva",
    "constructora": "Altius",
    "fotos": [
      "/images/instalaciones/fray-montalva-1.jpg",
      "/images/instalaciones/fray-montalva-2.jpg"
    ]
  },
  {
    "nombre": "Cerrillos II",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/cerrillos-ii-1.jpg",
      "/images/instalaciones/cerrillos-ii-2.jpg"
    ]
  },
  {
    "nombre": "Casa Rapel",
    "constructora": "Santolaya",
    "fotos": [
      "/images/instalaciones/casa-rapel-1.jpg",
      "/images/instalaciones/casa-rapel-2.jpg",
      "/images/instalaciones/casa-rapel-3.jpg"
    ]
  }
]

export const FINALIZADAS_SIN_FOTO: ObraSinFoto[] = [
  {
    "nombre": "Hipódromo",
    "constructora": "Santa Fe"
  },
  {
    "nombre": "Mayor Abe",
    "constructora": "Santolaya"
  },
  {
    "nombre": "Mirador San Pablo",
    "constructora": "Altius"
  },
  {
    "nombre": "Casona República",
    "constructora": "Kalam"
  }
]
