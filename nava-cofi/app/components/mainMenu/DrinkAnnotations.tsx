// app/components/mainMenu/DrinkAnnotations.tsx
'use client'

import { Annotation } from '../Drinks'

export default function DrinkAnnotations({ annotations }: { annotations: readonly Annotation[] }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
      {annotations.map((a, i) => {
        const midX = (a.x2 + a.x3) / 2
        const midY = (a.y2 + a.y3) / 2

        return (
          <g key={i} className="text-cream">
            <polyline
              points={`${a.x1},${a.y1} ${a.x2},${a.y2} ${a.x3},${a.y3}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.3"
            />
            <circle cx={a.x1} cy={a.y1} r="0.6" fill="currentColor" />

            <text
              x={midX}
              y={midY - 1}
              fontSize="1.5"
              textAnchor="middle"
              fill="currentColor"
            >
              {a.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}