"use client"

import * as React from "react"
import { useI18n } from "@/lib/i18n"
import { LOCALES } from "@/lib/i18n"
import { Button } from "@/components/ui/button"

export function LanguageToggle() {
  const { locale, setLocale } = useI18n()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const toggleLocale = () => {
    const nextLocale = locale === "id" ? "en" : "id"
    setLocale(nextLocale)
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLocale}
      aria-label="Toggle language"
    >
      <span className="text-sm font-mono font-semibold">{locale === "id" ? "EN" : "ID"}</span>
    </Button>
  )
}