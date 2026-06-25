"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"

interface RecallDistortionProps {
  originalText?: string
}

const DEFAULT_RECALLS = [
  { text: "Anak itu mengendarai sepeda di taman sambil memegang balon merah / The child rides a bicycle in the park while holding a red balloon", changed: false },
  { text: "Anak itu mengendarai sepeda di taman sambil memegang balon biru / The child rides a bicycle in the park while holding a blue balloon", changed: true },
  { text: "Anak itu mengendarai sepeda di pantai sambil memegang balon biru / The child rides a bicycle on the beach while holding a blue balloon", changed: true },
]

export function RecallDistortion({ originalText }: RecallDistortionProps) {
  const recalls = DEFAULT_RECALLS

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold">Distorsi Recall / Recall Distortion</h3>
        <p className="text-sm text-muted-foreground">Detail berubah setelah recall berulang / Details change after repeated recalls</p>
      </div>
      <div className="space-y-3">
        {recalls.map((recall, i) => (
          <div
            key={i}
            className={`rounded-xl border p-4 text-sm transition-all ${
              i === 0 ? "border-primary/30 bg-primary/5" : "border-border"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={i === 0 ? "default" : recall.changed ? "destructive" : "secondary"}>
                {i === 0 ? "Asli / Original" : `Recall #${i}`}
              </Badge>
              {recall.changed && (
                <span className="text-xs text-red-500 font-medium">
                  ⚠ berubah / changed
                </span>
              )}
            </div>
            <p className="leading-relaxed">{recall.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}