"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Lightbulb, RotateCcw, Shuffle, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MemoryPipeline } from "@/components/memory-pipeline"
import { MemoryStrength } from "@/components/memory-strength"
import { ForgettingCurve } from "@/components/forgetting-curve"
import { RecallDistortion } from "@/components/recall-distortion"
import { useI18n } from "@/lib/i18n"
import { scenarios, type Scenario } from "@/lib/data/scenarios"
import { insights } from "@/lib/data/insights"
import { funFacts } from "@/lib/data/fun-facts"

export default function PlaygroundPage() {
  const { locale, t } = useI18n()
  const tp = t.playground

  const [scenario, setScenario] = React.useState<Scenario | null>(null)
  const [phase, setPhase] = React.useState<"start" | "pipeline" | "recall" | "results" | "strength" | "forgetting" | "distortion" | "insights" | "funfacts">("start")
  const [pipelineStep, setPipelineStep] = React.useState(-1)
  const [answers, setAnswers] = React.useState<string[]>([])
  const [score, setScore] = React.useState(0)
  const [funFact, setFunFact] = React.useState("")

  React.useEffect(() => {
    setFunFact(funFacts[Math.floor(Math.random() * funFacts.length)][locale])
  }, [locale])

  const pickScenario = (id?: string) => {
    let s: Scenario
    if (id) {
      const found = scenarios.find((x) => x.id === id)
      s = found || scenarios[Math.floor(Math.random() * scenarios.length)]
    } else {
      s = scenarios[Math.floor(Math.random() * scenarios.length)]
    }
    setScenario(s)
    setAnswers(new Array(s.details.length).fill(""))
    setPhase("pipeline")
    setPipelineStep(0)
    setScore(0)

    // Animate pipeline
    let step = 0
    const interval = setInterval(() => {
      step++
      setPipelineStep(step)
      if (step >= 4) {
        clearInterval(interval)
      }
    }, 800)
  }

  const storeMemory = () => {
    setPhase("recall")
  }

  const submitAnswers = () => {
    if (!scenario) return
    let correctCount = 0
    scenario.details.forEach((d, i) => {
      const userAns = (answers[i] || "").trim().toLowerCase()
      const correctAns = d.correctAnswer[locale].trim().toLowerCase()
      if (userAns === correctAns) {
        correctCount++
      }
    })
    setScore((correctCount / scenario.details.length) * 100)
    setPhase("results")
  }

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setAnswers(newAnswers)
  }

  const restart = () => {
    setScenario(null)
    setPhase("start")
    setPipelineStep(-1)
    setAnswers([])
    setScore(0)
  }

  const randomScenario = () => {
    pickScenario()
  }

  // === START PHASE ===
  if (phase === "start") {
    return (
      <div className="container py-12 sm:py-16">
        <div className="mx-auto max-w-2xl space-y-8">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{tp.title}</h1>
            <p className="text-muted-foreground">{tp.subtitle}</p>
          </div>
          <Card className="animate-fade-in">
            <CardContent className="space-y-4 p-8 text-center">
              <Sparkles className="h-12 w-12 mx-auto text-primary" />
              <h2 className="text-xl font-semibold">Experience Simulator</h2>
              <p className="text-sm text-muted-foreground">Pilih skenario untuk memulai / Select a scenario to begin</p>
              <div className="flex flex-wrap justify-center gap-3 pt-4">
                <Button onClick={() => pickScenario()} size="lg">
                  {tp.storeMemory} <ArrowRight />
                </Button>
                <Button onClick={randomScenario} size="lg" variant="outline">
                  <Shuffle /> {tp.randomBtn}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (!scenario) return null

  return (
    <div className="container py-12 sm:py-16">
      <div className="mx-auto max-w-2xl space-y-8">

        {/* === PIPELINE PHASE === */}
        {phase === "pipeline" && (
          <>
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="text-xl">{scenario.name[locale]}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-base leading-relaxed">{scenario.event[locale]}</p>
                <MemoryPipeline activeStep={pipelineStep} />
                <Button onClick={storeMemory} disabled={pipelineStep < 4} className="w-full">
                  {tp.storeMemory}
                </Button>
              </CardContent>
            </Card>
          </>
        )}

        {/* === RECALL PHASE === */}
        {phase === "recall" && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>{tp.startRecall}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {scenario.details.map((detail, i) => (
                <div key={detail.id} className="space-y-2">
                  <p className="text-sm font-medium">
                    {tp.question} {i + 1} {tp.of} {scenario.details.length}
                  </p>
                  <p className="text-sm text-muted-foreground">{detail.text[locale]}</p>
                  <Input
                    value={answers[i] || ""}
                    onChange={(e) => handleAnswerChange(i, e.target.value)}
                    placeholder="Jawaban / Answer..."
                  />
                </div>
              ))}
              <Button onClick={submitAnswers} className="w-full">
                {tp.seeResults}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* === RESULTS PHASE === */}
        {phase === "results" && (
          <>
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>{tp.originalEvent}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{scenario.event[locale]}</p>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>{tp.seeResults}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {scenario.details.map((detail, i) => {
                  const userAns = (answers[i] || "").trim().toLowerCase()
                  const correctAns = detail.correctAnswer[locale].trim().toLowerCase()
                  const isCorrect = userAns === correctAns
                  return (
                    <div key={detail.id} className="rounded-xl border p-4 text-sm">
                      <p className="font-medium mb-2">{detail.text[locale]}</p>
                      <p className={isCorrect ? "text-green-600" : "text-red-500"}>
                        {isCorrect ? tp.correct : tp.incorrect}: {answers[i] || "(empty)"}
                      </p>
                      {!isCorrect && (
                        <p className="text-green-600 mt-1">✓ {detail.correctAnswer[locale]}</p>
                      )}
                    </div>
                  )
                })}
                <Button onClick={() => setPhase("strength")} className="w-full">
                  Lihat kekuatan memori / See memory strength <ArrowRight />
                </Button>
              </CardContent>
            </Card>
          </>
        )}

        {/* === STRENGTH PHASE === */}
        {phase === "strength" && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>{tp.strength}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MemoryStrength value={score} />
              <Button onClick={() => setPhase("forgetting")} className="w-full">
                Lihat kurva lupa / See forgetting curve <ArrowRight />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* === FORGETTING CURVE PHASE === */}
        {phase === "forgetting" && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>{tp.forgettingTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ForgettingCurve />
              <Button onClick={() => setPhase("distortion")} className="w-full">
                Lihat distorsi recall / See recall distortion <ArrowRight />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* === DISTORTION PHASE === */}
        {phase === "distortion" && (
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle>{tp.distortionTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RecallDistortion />
              <Button onClick={() => setPhase("insights")} className="w-full">
                Wawasan edukatif / Educational insights <ArrowRight />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* === INSIGHTS PHASE === */}
        {phase === "insights" && (
          <>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-center">{tp.insightsTitle}</h2>
              {insights.map((insight) => (
                <Card key={insight.id} className="animate-fade-in">
                  <CardContent className="space-y-2 p-6">
                    <h3 className="font-semibold text-lg">{insight.title[locale]}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{insight.body[locale]}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center">
              <Button onClick={() => setPhase("funfacts")} className="w-full max-w-md">
                Fakta menarik / Fun facts <ArrowRight />
              </Button>
            </div>
          </>
        )}

        {/* === FUN FACTS PHASE === */}
        {phase === "funfacts" && (
          <>
            <Card className="animate-fade-in">
              <CardContent className="space-y-4 p-8 text-center">
                <Lightbulb className="h-10 w-10 mx-auto text-primary" />
                <h2 className="text-xl font-bold">{tp.funFactsTitle}</h2>
                <p className="text-lg leading-relaxed">{funFact}</p>
              </CardContent>
            </Card>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => pickScenario()}>
                {tp.nextScenario} <ArrowRight />
              </Button>
              <Button variant="outline" onClick={randomScenario}>
                <Shuffle /> {tp.randomBtn}
              </Button>
              <Button variant="ghost" onClick={restart}>
                <RotateCcw /> {tp.restart}
              </Button>
            </div>
          </>
        )}

      </div>
    </div>
  )
}