"use client"

import * as React from "react"

interface MemoryStrengthProps {
  value: number
}

export function MemoryStrength({ value }: MemoryStrengthProps) {
  const rounded = Math.round(value)

  let label: string
  let color: string
  if (rounded >= 60) {
    label = "Kuat / Strong"
    color = "bg-green-500"
  } else if (rounded >= 30) {
    label = "Sedang / Moderate"
    color = "bg-yellow-500"
  } else {
    label = "Lemah / Weak"
    color = "bg-red-500"
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Kekuatan Memori / Memory Strength</span>
        <span className="font-mono font-bold">{rounded}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
          style={{ width: `${rounded}%` }}
        />
      </div>
      <p className="text-sm font-medium text-muted-foreground text-center">{label}</p>
    </div>
  )
}