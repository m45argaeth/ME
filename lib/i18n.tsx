"use client"

import * as React from "react"

export type Locale = "id" | "en"
export const LOCALES: Locale[] = ["id", "en"]
export const DEFAULT_LOCALE: Locale = "id"
const STORAGE_KEY = "me-locale"

const id = {
  nav: {},
  hero: {
    badge: "Playground edukasi tentang cara kerja memori manusia",
    title: "Memory Explorer",
    subtitle:
      "Pahami bahwa memori bukan sistem rekaman sempurna — tapi proses encoding, penyimpanan, dan recall yang bisa berubah.",
    startTest: "Mulai Eksplorasi",
    randomScenario: "Skenario Acak",
    flowExperience: "Pengalaman",
    flowMemory: "Memori",
    flowRecall: "Recall",
    caption:
      "Otakmu tidak merekam — ia merekonstruksi. Setiap kali kamu mengingat, memori berubah sedikit.",
  },
  sections: {
    howTitle: "Cara kerjanya",
    howSubtitle: "Tiga langkah, sepenuhnya di browser-mu.",
    steps: [
      {
        title: "1. Baca pengalaman",
        body: "Kamu diberi skenario singkat tentang suatu peristiwa.",
      },
      {
        title: "2. Simpan & uji recall",
        body: "Sistem memori-mu bekerja: attention → encoding → storage → recall.",
      },
      {
        title: "3. Lihat hasilnya",
        body: "Temukan bagaimana memori berubah, terdistorsi, dan memudar seiring waktu.",
      },
    ],
    insightTeaserTitle: "Wawasan edukatif",
    insightTeaserBody:
      "Pelajari bagaimana memori sebenarnya bekerja — dari encoding hingga distorsi.",
    dailyTitle: "Skenario Hari Ini",
    dailyBody: "Satu skenario baru tiap hari. Tanpa akun.",
    dailyCta: "Coba skenario hari ini",
    funFactTitle: "Tahukah kamu?",
  },
  playground: {
    title: "Playground",
    subtitle:
      "Baca skenarionya, simpan ke memori, lalu uji seberapa baik kamu mengingatnya.",
    storeMemory: "Simpan Memori",
    stored: "Tersimpan!",
    startRecall: "Mulai Recall Test",
    question: "Pertanyaan",
    of: "dari",
    nextQuestion: "Pertanyaan Berikutnya",
    seeResults: "Lihat Hasil",
    strength: "Kekuatan Memori",
    strong: "Kuat",
    moderate: "Sedang",
    weak: "Lemah",
    originalEvent: "Peristiwa Asli",
    remembered: "Detail yang Diingat",
    forgotten: "Detail yang Terlupa",
    correct: "Benar ✓",
    incorrect: "Salah ✗",
    pipelineTitle: "Pipeline Memori",
    experience: "Pengalaman",
    attention: "Perhatian",
    encoding: "Encoding",
    storage: "Penyimpanan",
    recall: "Recall",
    forgettingTitle: "Kurva Lupa",
    forgettingSubtitle: "Retensi memori menurun seiring waktu",
    retention: "Retensi",
    after1h: "1 jam",
    after1d: "1 hari",
    after1w: "1 minggu",
    after1m: "1 bulan",
    distortionTitle: "Distorsi Recall",
    distortionSubtitle: "Detail berubah setelah recall berulang",
    original: "Asli",
    afterRecalls: "Setelah recall ke-{n}",
    detailsChanged: "detail berubah",
    insightsTitle: "Wawasan Edukatif",
    funFactsTitle: "Fakta Menarik",
    restart: "Ulang dari awal",
    nextScenario: "Skenario berikutnya",
    randomBtn: "Skenario acak",
    share: "Bagikan",
    copied: "Disalin ke clipboard",
    profileTitle: "Profil Memori-ku",
    profileEmpty: "Selesaikan beberapa skenario untuk melihat pola memorimu.",
    profileNote: "Hanya untuk edukasi. Bukan diagnosis psikologis.",
  },
  footer: {
    eduNote:
      "Memori adalah proses rekonstruksi, bukan pemutaran ulang. Semua orang mengalaminya. Alat ini bersifat edukatif, bukan penilaian psikologis.",
  },
}

export type Dict = typeof id

const en: Dict = {
  nav: {},
  hero: {
    badge: "An educational playground about how human memory works",
    title: "Memory Explorer",
    subtitle:
      "Understand that memory is not a perfect recording system — it's a process of encoding, storing, and recalling that can change.",
    startTest: "Start Exploring",
    randomScenario: "Random Scenario",
    flowExperience: "Experience",
    flowMemory: "Memory",
    flowRecall: "Recall",
    caption:
      "Your brain doesn't record — it reconstructs. Every time you recall, the memory shifts slightly.",
  },
  sections: {
    howTitle: "How it works",
    howSubtitle: "Three steps, entirely in your browser.",
    steps: [
      {
        title: "1. Read an experience",
        body: "You're given a short scenario about an event.",
      },
      {
        title: "2. Store & test recall",
        body: "Your memory system works: attention → encoding → storage → recall.",
      },
      {
        title: "3. See the results",
        body: "Discover how memory changes, distorts, and fades over time.",
      },
    ],
    insightTeaserTitle: "Educational Insights",
    insightTeaserBody:
      "Learn how memory actually works — from encoding to distortion.",
    dailyTitle: "Today's Scenario",
    dailyBody: "A new scenario every day. No account required.",
    dailyCta: "Try today's scenario",
    funFactTitle: "Did you know?",
  },
  playground: {
    title: "Playground",
    subtitle:
      "Read the scenario, store it in memory, then test how well you remember it.",
    storeMemory: "Store Memory",
    stored: "Stored!",
    startRecall: "Start Recall Test",
    question: "Question",
    of: "of",
    nextQuestion: "Next Question",
    seeResults: "See Results",
    strength: "Memory Strength",
    strong: "Strong",
    moderate: "Moderate",
    weak: "Weak",
    originalEvent: "Original Event",
    remembered: "Remembered Details",
    forgotten: "Forgotten Details",
    correct: "Correct ✓",
    incorrect: "Incorrect ✗",
    pipelineTitle: "Memory Pipeline",
    experience: "Experience",
    attention: "Attention",
    encoding: "Encoding",
    storage: "Storage",
    recall: "Recall",
    forgettingTitle: "Forgetting Curve",
    forgettingSubtitle: "Memory retention decreases over time",
    retention: "Retention",
    after1h: "1 hour",
    after1d: "1 day",
    after1w: "1 week",
    after1m: "1 month",
    distortionTitle: "Recall Distortion",
    distortionSubtitle: "Details change after repeated recalls",
    original: "Original",
    afterRecalls: "After recall #{n}",
    detailsChanged: "details changed",
    insightsTitle: "Educational Insights",
    funFactsTitle: "Fun Facts",
    restart: "Start over",
    nextScenario: "Next scenario",
    randomBtn: "Random scenario",
    share: "Share",
    copied: "Copied to clipboard",
    profileTitle: "My Memory Profile",
    profileEmpty: "Complete a few scenarios to see your memory patterns.",
    profileNote: "Educational only. Not a psychological diagnosis.",
  },
  footer: {
    eduNote:
      "Memory is a reconstruction process, not a playback. Everyone experiences this. This tool is educational and not a psychological assessment.",
  },
}

const DICTS: Record<Locale, Dict> = { id, en }

interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dict
}

const I18nContext = React.createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(DEFAULT_LOCALE)

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null
      if (stored && LOCALES.includes(stored)) {
        setLocaleState(stored)
        document.documentElement.lang = stored
      }
    } catch {
      /* ignore */
    }
  }, [])

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
      document.documentElement.lang = next
    } catch {
      /* ignore */
    }
  }, [])

  const value = React.useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t: DICTS[locale] }),
    [locale, setLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nContext)
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return ctx
}
