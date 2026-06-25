"use client"

import * as React from "react"

interface ForgettingCurveProps {
  points?: { label: string; retention: number }[]
}

const DEFAULT_POINTS = [
  { label: "1 jam", retention: 70 },
  { label: "1 hari", retention: 45 },
  { label: "1 minggu", retention: 25 },
  { label: "1 bulan", retention: 15 },
]

export function ForgettingCurve({ points = DEFAULT_POINTS }: ForgettingCurveProps) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  const width = 400
  const height = 200
  const padding = 40

  const graphWidth = width - padding * 2
  const graphHeight = height - padding * 2

  const pathData = points
    .map((point, i) => {
      const x = padding + (i / (points.length - 1)) * graphWidth
      const y = padding + graphHeight - (point.retention / 100) * graphHeight
      return `${i === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold">Kurva Lupa / Forgetting Curve</h3>
        <p className="text-sm text-muted-foreground">Retensi memori menurun seiring waktu / Memory retention decreases over time</p>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" style={{ maxWidth: "500px" }}>
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = padding + graphHeight - (tick / 100) * graphHeight
          return (
            <g key={tick}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="currentColor" strokeOpacity={0.1} />
              <text x={padding - 5} y={y + 4} textAnchor="end" fontSize="10" fill="currentColor" opacity={0.5}>
                {tick}%
              </text>
            </g>
          )
        })}
        
        {/* Curve */}
        <path d={pathData} fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
        
        {/* Area under curve */}
        <path
          d={`${pathData} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`}
          fill="hsl(var(--primary))"
          fillOpacity={0.1}
        />
        
        {/* Points */}
        {points.map((point, i) => {
          const x = padding + (i / (points.length - 1)) * graphWidth
          const y = padding + graphHeight - (point.retention / 100) * graphHeight
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r={hoveredIndex === i ? 6 : 4}
                fill="hsl(var(--primary))"
                stroke="var(--background)"
                strokeWidth="2"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
              <text x={x} y={height - padding + 15} textAnchor="middle" fontSize="10" fill="currentColor" opacity={0.7}>
                {point.label}
              </text>
              {hoveredIndex === i && (
                <g>
                  <rect
                    x={x - 25}
                    y={y - 25}
                    width="50"
                    height="20"
                    rx="4"
                    fill="var(--background)"
                    stroke="currentColor"
                    strokeOpacity={0.2}
                  />
                  <text x={x} y={y - 12} textAnchor="middle" fontSize="11" fontWeight="bold" fill="currentColor">
                    {point.retention}%
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}