// app/components/Drinks.ts

export type Category = 'caliente' | 'fria'

export type Annotation = {
  label: string
  x1: number
  y1: number
  x2: number
  y2: number
  x3: number
  y3: number
}

export const DRINKS = {
  latte: {
    label: 'Latte',
    video: '/models/latte.webm',
    dulzor: '■ ■ □ □ □',
    description: 'Bebida cremosa, suave y naturalmente dulce. Se prepara con una proporcion 1:2 (un shot de espresso por dos de leche).',
    category: 'caliente',
    annotations: [
  { label: 'Espuma suave', x1: 23.6, y1: 47.4, x2: 19.8, y2: 42, x3: 8.1, y3: 42 },
  { label: 'Leche : 2', x1: 13.3, y1: 50, x2: 9.8, y2: 52.4, x3: 1.7, y3: 52.4 },
  { label: 'Cafe : 1', x1: 19.4, y1: 58, x2: 14.3, y2: 62.7, x3: 2.7, y3: 62.7 },
  ],
  },
  flatWhite: {
    label: 'Flat White',
    video: '/models/flatWhite.webm',
    dulzor: '■ □ □ □ □',
    description: 'Intenso sabor de café con textura sedosa en la leche. Proporcion 1 cafe : 1 leche',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  capuchino: {
    label: 'Capuchino',
    video: '/models/capuchino.webm',
    dulzor: '■ ■ □ □ □',
    description: 'Clasica bebida con leche espumosa y un toque de canela en polvo.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  moka: {
    label: 'Moka',
    video: '/models/moka.webm',
    dulzor: '■ ■ ■ □ □',
    description: 'Cafe, chocolate y expresso mezclados para un sabor dulce y rico.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  latteEspanol: {
    label: 'Latte Español',
    video: '/models/spanishLatte.webm',
    dulzor: '■ ■ ■ ■ ■',
    description: 'Café cremoso con un toque de leche condensada. Uno de los favoritos si te gusta lo dulce.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  americano: {
    label: 'Americano',
    video: '/models/americano.webm',
    dulzor: '■ □ □ □ □',
    description: 'Shot de expresso con agua caliente. Proximanente disponible con metodos de filtrado.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  // bebidas frías
  icedLatte: {
    label: 'Brown Iced Latte',
    video: '/models/icedLatte.webm',
    dulzor: '■ ■ ■ □ □',
    description: 'Versión fría del latte clásico, servido con hielo y jarabe de azucar morena.',
    category: 'fria',
    annotations: [] as Annotation[],
  },
  icedMocha: {
    label: 'Iced Mocha',
    video: '/models/icedLatte.webm',
    dulzor: '■ ■ ■ □ □',
    description: 'Versión fría del moka, servido con hielo y jarabe de chocolate.',
    category: 'fria',
    annotations: [] as Annotation[],
  },
  coldBrew: {
    label: 'Cold Brew',
    video: '/models/icedLatte.webm',
    dulzor: '□ □ □ □ □',
    description: 'Café infusionado en frío durante al menos 24hrs, servido con hielo. Cambia dependiendo la temporada y esta sujeto a disponibilidad.',
    category: 'fria',
    annotations: [] as Annotation[],
  },

} as const

export type DrinkType = keyof typeof DRINKS

// Se calcula una sola vez al cargar el módulo, no en cada render
export const DRINKS_BY_CATEGORY: Record<Category, DrinkType[]> = {
  caliente: (Object.keys(DRINKS) as DrinkType[]).filter((k) => DRINKS[k].category === 'caliente'),
  fria: (Object.keys(DRINKS) as DrinkType[]).filter((k) => DRINKS[k].category === 'fria'),
}