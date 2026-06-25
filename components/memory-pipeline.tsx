"use client"

import * as React from "react"

interface MemoryPipelineProps {
  activeStep?: number
}

export function MemoryPipeline({ activeStep = -1 }: MemoryPipelineProps) {
  const steps = [
    { id: 0, label: "Experience" },
    { id: 1, label: "Attention" },
    { id: 2, label: "Encoding" },
    { id: 3, label: "Storage" },
    { id: 4, label: "Recall" },
  ]

  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto pb-2">
      {steps.map((step, i) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <div
              className={`
                flex h-12 w-12 items-center justify-center rounded-xl font-mono text-sm font-bold transition-all duration-500
                ${
                  activeStep >= step.id
                    ? "bg-primary text-primary-foreground scale-110 shadow-md"
                    : "bg-muted text-muted-foreground"
                }
              `}
            >
              {step.id + 1}
            </div>
            <span className="mt-2 text-xs font-medium text-muted-foreground">
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center pt-0 sm:pt-0">
              <div
                className={`
                  h-0.5 w-8 sm:w-12 transition-all duration-700
                  ${activeStep > step.id ? "bg-primary" : "bg-muted"}
                `}
              />
              {activeStep > step.id && (
                <div className="h-0.5 w-0 animate-[pipeline-pulse_1s_ease-out] bg-primary" style={{ width: "100%" }} />
              )}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}