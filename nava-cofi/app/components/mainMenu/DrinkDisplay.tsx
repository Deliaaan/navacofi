// app/components/mainMenu/DrinkDisplay.tsx
'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { DRINKS, DrinkType } from '../Drinks'
import DrinkAnnotations from './DrinkAnnotations'

const FRAME_INTERVAL_MS = 450
const BASE_PATH = process.env.NODE_ENV === 'production' ? '/navacofi' : ''

function withBasePath(src: string) {
  if (!src.startsWith('/') || src.startsWith(`${BASE_PATH}/`)) return src
  return `${BASE_PATH}${src}`
}

function WebpGif({ frames, alt }: { frames: readonly [string, string]; alt: string }) {
  const [frameIndex, setFrameIndex] = useState(0)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev === 0 ? 1 : 0))
    }, FRAME_INTERVAL_MS)

    return () => window.clearInterval(id)
  }, [])

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center border border-cream/30 rounded-lg text-cream/60 text-sm text-center px-4">
        Imagen próximamente
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      {frames.map((src, index) => {
        const resolvedSrc = withBasePath(src)
        return (
          <Image
            key={src}
            src={resolvedSrc}
            alt={alt}
            fill
            sizes="(max-width: 640px) 340px, 400px"
            priority
            unoptimized
            onError={() => setHasError(true)}
            className={`object-contain ${
              frameIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )
      })}
    </div>
  )
}