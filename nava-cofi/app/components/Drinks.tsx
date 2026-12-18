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
    frames: ['/cafegifs/latte/Latte1.webp', '/cafegifs/latte/Latte2.webp'] as const,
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
    frames: ['/cafegifs/flat/Flat1.png', '/cafegifs/flat/Flat2.png'] as const,
    dulzor: '■ □ □ □ □',
    description: 'Intenso sabor de café con textura sedosa en la leche. Proporcion 1 cafe : 1 leche',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  capuchino: {
    label: 'Capuchino',
    frames: ['/cafegifs/capuchino/Capuchino1.png', '/cafegifs/capuchino/Capuchino2.png'] as const,
    dulzor: '■ ■ □ □ □',
    description: 'Clasica bebida con leche espumosa y un toque de canela en polvo.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  moka: {
    label: 'Moka',
    frames: ['/cafegifs/moka/moka1.png', '/cafegifs/moka/moka2.png'] as const,
    dulzor: '■ ■ ■ □ □',
    description: 'Cafe, chocolate y expresso mezclados para un sabor dulce y rico.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  latteEspanol: {
    label: 'Latte Español',
    frames: ['/cafegifs/latteEspanol/latteEspanol1.png', '/cafegifs/latteEspanol/latteEspanol2.png'] as const,
    dulzor: '■ ■ ■ ■ ■',
    description: 'Café cremoso con un toque de leche condensada. Uno de los favoritos si te gusta lo dulce.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  americano: {
    label: 'Americano',
    frames: ['/cafegifs/americano/americano1.png', '/cafegifs/americano/americano2.png'] as const,
    dulzor: '■ □ □ □ □',
    description: 'Shot de expresso con agua caliente. Proximanente disponible con metodos de filtrado.',
    category: 'caliente',
    annotations: [] as Annotation[],
  },
  // bebidas frías
  icedLatte: {
    label: 'Iced Latte',
    frames: ['/cafegifs/icedLatte/icedLatte1.png', '/cafegifs/icedLatte/icedLatte2.png'] as const,
    dulzor: '■ ■ ■ □ □',
    description: 'Versión fría del latte clásico, servido con hielo y jarabe de azucar morena.',
    category: 'fria',
    annotations: [] as Annotation[],
  },
  icedMocha: {
    label: 'Iced Moka',
    frames: ['/cafegifs/icedMoka/icedMoka1.png', '/cafegifs/icedMoka/icedMoka2.png'] as const,
    dulzor: '■ ■ ■ □ □',
    description: 'Versión fría del moka, servido con hielo y jarabe de chocolate.',
    category: 'fria',
    annotations: [] as Annotation[],
  },
  coldBrew: {
    label: 'Cold Brew',
    frames: ['/cafegifs/coldBrew/coldBrew1.png', '/cafegifs/coldBrew/coldBrew2.png'] as const,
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