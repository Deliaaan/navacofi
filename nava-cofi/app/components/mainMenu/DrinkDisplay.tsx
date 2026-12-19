// app/components/mainMenu/DrinkDisplay.tsx
'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { DRINKS, DrinkType } from '../Drinks'
import DrinkAnnotations from './DrinkAnnotations'
import Typewriter from './Typewriter'

const FRAME_INTERVAL_MS = 450
const BASE_PATH = process.env.NODE_ENV === 'production' ? '/navacofi' : ''

function withBasePath(src: string) {
  if (!src.startsWith('/') || src.startsWith(`${BASE_PATH}/`)) return src
  return `${BASE_PATH}${src}`
}

function WebpGif({ frames, alt }: { frames: readonly [string, string]; alt: string }) {
  const [frameIndex, setFrameIndex] = useState<0 | 1>(0)
  const [preloadSecond, setPreloadSecond] = useState(false)
  const [frameErrors, setFrameErrors] = useState<[boolean, boolean]>([false, false])

  useEffect(() => {
    setFrameIndex(0)
    setPreloadSecond(false)
    setFrameErrors([false, false])
  }, [frames])

  useEffect(() => {
    if (!preloadSecond) return

    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev === 0 ? 1 : 0))
    }, FRAME_INTERVAL_MS)

    return () => window.clearInterval(id)
  }, [preloadSecond])

  const markError = (index: 0 | 1) => {
    setFrameErrors((prev) => {
      const next: [boolean, boolean] = [...prev] as [boolean, boolean]
      next[index] = true
      return next
    })
  }

  if (frameErrors[0] && frameErrors[1]) {
    return (
      <div className="w-full h-full flex items-center justify-center border border-cream/30 rounded-lg text-cream/60 text-sm text-center px-4">
        Imagen próximamente
      </div>
    )
  }

  const firstSrc = withBasePath(frames[0])
  const secondSrc = withBasePath(frames[1])

  return (
    <div className="relative w-full h-full">
      {!frameErrors[0] && (
        <Image
          key={firstSrc}
          src={firstSrc}
          alt={alt}
          fill
          sizes="(max-width: 640px) 340px, 400px"
          priority
          unoptimized
          onLoad={() => {
            window.setTimeout(() => setPreloadSecond(true), FRAME_INTERVAL_MS * 2)
          }}
          onError={() => markError(0)}
          className={`object-contain ${frameIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {preloadSecond && !frameErrors[1] && (
        <Image
          key={secondSrc}
          src={secondSrc}
          alt={alt}
          fill
          sizes="(max-width: 640px) 340px, 400px"
          unoptimized
          onError={() => markError(1)}
          className={`object-contain ${frameIndex === 1 ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}

export default function DrinkDisplay({ drinkKey }: { drinkKey: DrinkType }) {
  const drink = DRINKS[drinkKey]

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
      <div className="flex-1 min-h-[220px] w-full flex">
        <AnimatePresence mode="wait">
          <motion.div
            key={drinkKey}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="w-full h-full flex items-center justify-center"
          >
            <div id="canvas" className="relative w-full h-full max-w-[340px] sm:max-w-[400px] max-h-[380px] mx-auto">
              <WebpGif key={drinkKey} frames={drink.frames} alt={drink.label} />
              {/* <DrinkAnnotations annotations={drink.annotations} /> */}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col text-cream text-lg pb-2">
        <p className="font-bold text-2xl">Descripción:</p>
        <p>
          <Typewriter key={drinkKey} text={drink.description} />
        </p>
        <hr className="border-cream/50 my-2.5" />
        <p className="font-bold text-2xl">Dulzor:</p>
        <p>{drink.dulzor}</p>
      </div>
    </div>
  )
}