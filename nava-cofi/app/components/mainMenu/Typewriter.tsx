// app/components/mainMenu/Typewriter.tsx
'use client'

import { useEffect, useState } from 'react'

export default function Typewriter({ text, speed = 20 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) clearInterval(interval)
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  const isDone = displayed.length === text.length

  return (
    <span>
      {displayed}
      {!isDone && <span className="animate-pulse">▍</span>}
    </span>
  )
}