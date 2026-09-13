'use client'

import { useState } from 'react'

type Point = { x: number; y: number }
type Annotation = { label: string; x1: number; y1: number; x2: number; y2: number; x3: number; y3: number }

export default function CalibrationHelper() {
  const [buffer, setBuffer] = useState<Point[]>([])
  const [annotations, setAnnotations] = useState<Annotation[]>([])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = +(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)
    const y = +(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)

    const next = [...buffer, { x, y }]

    if (next.length < 3) {
      setBuffer(next)
      return
    }

    // Tercer clic: ya tenemos los 3 puntos, pedimos el nombre y guardamos
    const label = prompt('¿Nombre de esta capa? (ej: Espuma)') || 'Sin nombre'
    setAnnotations((prev) => [
      ...prev,
      {
        label,
        x1: next[0].x, y1: next[0].y,
        x2: next[1].x, y2: next[1].y,
        x3: next[2].x, y3: next[2].y,
      },
    ])
    setBuffer([])
  }

  const code = `annotations: [\n${annotations
    .map(
      (a) =>
        `  { label: '${a.label}', x1: ${a.x1}, y1: ${a.y1}, x2: ${a.x2}, y2: ${a.y2}, x3: ${a.x3}, y3: ${a.y3} },`
    )
    .join('\n')}\n],`

  return (
    <>
      <div onClick={handleClick} className="absolute inset-0 cursor-crosshair z-50">
        {/* Líneas ya confirmadas (3 puntos completos) */}
        {annotations.map((a, i) => (
          <svg key={i} viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
            <polyline
              points={`${a.x1},${a.y1} ${a.x2},${a.y2} ${a.x3},${a.y3}`}
              fill="none"
              stroke="lime"
              strokeWidth="0.3"
            />
          </svg>
        ))}

        {/* Puntos ya clickeados de la línea que estás armando ahora */}
        {buffer.map((p, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          />
        ))}
      </div>

      <div className="absolute top-full mt-2 left-0 w-[300px] bg-black/85 text-white text-xs p-2 rounded max-h-40 overflow-auto z-50">
        <p className="mb-1">
          Click {buffer.length + 1} de 3 {buffer.length === 0 && '(sobre el líquido)'}
          {buffer.length === 1 && '(punto de quiebre)'}
          {buffer.length === 2 && '(final de la línea recta)'}
        </p>
        <button onClick={() => navigator.clipboard.writeText(code)} className="underline mb-1">
          Copiar código ({annotations.length} líneas)
        </button>
        <pre className="whitespace-pre-wrap">{code}</pre>
      </div>
    </>
  )
}