// app/components/mainMenu/Typewriter.tsx
'use client'

import { useEffect, useState } from 'react'

export default function Typewriter({ text, speed = 20 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        return
      }
      i++
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  const isDone = displayed.length === text.length

  return (
    <span className="relative block">
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        {displayed}
        {!isDone && <span className="animate-pulse">▍</span>}
      </span>
    </span>
  )
}