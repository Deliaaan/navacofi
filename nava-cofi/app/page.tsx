"use client";

import { useState } from "react";
import { Doto, Moirai_One, Jersey_10, Krona_One } from "next/font/google";
import RecommendedTicker from './components/sidebar/RecommendedTicker'
import DrinkMenu from './components/mainMenu/DrinkMenu'
import DrinkDisplay from './components/mainMenu/DrinkDisplay'
import { DRINKS_BY_CATEGORY, DrinkType, Category } from './components/Drinks'
const BASE_PATH = process.env.NODE_ENV === "production" ? "/navacofi" : "";
const assetUrl = (path: string) => `${BASE_PATH}${path}`;

const doto = Doto({ subsets: ["latin"] });
const moirai = Moirai_One({ weight: "400" });
const jersey10 = Jersey_10({ subsets: ['latin'], weight: '400' })
const kronaOne = Krona_One({ weight: "400" });

export default function Home() {
  const [category, setCategory] = useState<Category>('caliente')

  // Una selección independiente por categoría, para no perder
  // qué bebida tenías elegida al ir y volver entre calientes/frías
  const [selections, setSelections] = useState<Record<Category, DrinkType>>({
    caliente: DRINKS_BY_CATEGORY.caliente[0],
    fria: DRINKS_BY_CATEGORY.fria[0],
  })

  const toggleCategory = () => {
    setCategory((prev) => (prev === 'caliente' ? 'fria' : 'caliente'))
  }

  return (
    <div className={`min-h-dvh flex bg-cofi-green text-black ${category === 'fria' ? 'theme-fria' : ''}`}>
      <aside className="fixed top-0 left-0 z-20 w-14 sm:w-18 h-dvh border-r border-black flex flex-col items-center p-1 bg-cream">
        <div className="flex flex-col gap-3 sm:gap-5 items-center shrink-0 pt-1">
          <div className={`text-cofi-green text-base sm:text-xl leading-tight font-bold text-center ${doto.className}`}>
            Nava
            <br />
            Cofi
          </div>
          <h1 className={`text-5xl sm:text-6xl leading-[0.82] tracking-tight font-normal text-menu-black ${moirai.className}`}>
            {"MENU".split("").map((letter, i) => (
              <span key={i} className="block">{letter}</span>
            ))}
          </h1>
        </div>

        <RecommendedTicker />

        <span className={`[writing-mode:vertical-rl] rotate-180 text-2xl sm:text-3xl font-bold text-cofi-green py-2 px-1 sm:p-3 shrink-0 ${jersey10.className}`}>
          Favoritos:
        </span>
      </aside>

      <main className="flex-1 ml-14 sm:ml-18 overflow-hidden relative">
        <div
          className={`flex w-[200%] transition-transform duration-500 ease-in-out ${
            category === 'fria' ? '-translate-x-1/2' : 'translate-x-0'
          }`}
        >
          {/* Panel Calientes */}
          <div className="w-1/2 shrink-0 min-h-dvh p-4 flex flex-col">
            <div className="flex flex-row justify-between text-cream items-center gap-2 mb-4 sm:mb-6">
              <div className={`flex flex-row items-center justify-start ${kronaOne.className}`}>
                <h1 className="text-2xl leading-tight">Bebidas <br /> Calientes</h1>
              </div>

              <button onClick={toggleCategory} className="flex flex-row items-center justify-end gap-1 shrink-0" aria-label="Cambiar a bebidas frías">
                <div
                  className="bg-cream w-7 h-7 sm:w-8 sm:h-8 scale-125"
                  style={{
                    WebkitMaskImage: `url(${assetUrl('/img/ice.svg')})`,
                    maskImage: `url(${assetUrl('/img/ice.svg')})`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                  }}
                />
                <div
                  className="bg-cream w-7 h-7 sm:w-8 sm:h-8 scale-150"
                  style={{
                    WebkitMaskImage: `url(${assetUrl('/img/arrow.svg')})`,
                    maskImage: `url(${assetUrl('/img/arrow.svg')})`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                  }}
                />
              </button>
            </div>

            <DrinkMenu
              category="caliente"
              selected={selections.caliente}
              onSelect={(d) => setSelections((s) => ({ ...s, caliente: d }))}
            />

            {category === 'caliente' && selections.caliente && (
              <DrinkDisplay drinkKey={selections.caliente} />
            )}
          </div>

          {/* Panel Frías */}
          <div className="w-1/2 shrink-0 min-h-dvh p-4 flex flex-col">
            <div className="flex flex-row justify-between text-cream items-center gap-2 mb-4 sm:mb-6">
              <div className={`flex flex-row items-center justify-start ${kronaOne.className}`}>
                <h1 className="text-2xl leading-tight">Bebidas <br /> Frías</h1>
              </div>

              <button onClick={toggleCategory} className="flex flex-row items-center justify-end gap-1 shrink-0" aria-label="Cambiar a bebidas calientes">
                <div
                  className="bg-cream w-7 h-7 sm:w-8 sm:h-8 scale-125"
                  style={{
                    WebkitMaskImage: `url(${assetUrl('/img/fire.svg')})`,
                    maskImage: `url(${assetUrl('/img/fire.svg')})`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                  }}
                />
                <div
                  className="bg-cream w-7 h-7 sm:w-8 sm:h-8 scale-150 rotate-180"
                  style={{
                    WebkitMaskImage: `url(${assetUrl('/img/arrow.svg')})`,
                    maskImage: `url(${assetUrl('/img/arrow.svg')})`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                  }}
                />
              </button>
            </div>

            <DrinkMenu
              category="fria"
              selected={selections.fria}
              onSelect={(d) => setSelections((s) => ({ ...s, fria: d }))}
            />

            {category === 'fria' && selections.fria && (
              <DrinkDisplay drinkKey={selections.fria} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}