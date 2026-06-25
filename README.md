# 🧠 Memory Explorer (ME)

> **Memori bukan rekaman sempurna — tapi proses encoding, penyimpanan, dan recall.**
> **Memory is not a perfect recording — it's a process of encoding, storing, and recalling.**

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38bdf8?logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-000?logo=vercel)

🔗 **Live → [me-playground.vercel.app](https://me-playground.vercel.app)**

</div>

---

## 🌐 Overview

**Memory Explorer** is an educational playground that helps you understand how memory works — from encoding experiences, storing them, to recalling them. Explore 6 vivid scenarios, test your recall ability, and discover how memories fade and distort over time.

No server. No uploads. 100% client-side.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎭 **Experience Simulator** | 6 vivid bilingual scenarios (Park, School, Airport, Restaurant, Office, Beach) |
| 🔗 **Memory Pipeline** | Animated visualization: Experience → Attention → Encoding → Storage → Recall |
| 📝 **Recall Test** | 4-5 questions per scenario with text input |
| 📊 **Results Summary** | Side-by-side comparison of your answers vs correct answers |
| 💪 **Memory Strength Meter** | Visual bar: Strong (>60%), Moderate (30-60%), Weak (<30%) |
| 📉 **Forgetting Curve** | Interactive SVG showing retention at 1h, 1d, 1w, 1m |
| 🔄 **Recall Distortion** | See how details change after repeated recalls |
| 🧬 **Educational Insights** | 3 key insights about memory reconstruction |
| 💡 **Fun Facts** | Curated bilingual facts about human memory |
| 🌗 **Dark / Light Theme** | Toggle between themes with system preference support |
| 🌏 **Bahasa Indonesia / English** | Full bilingual UI with seamless language switching |
| 📱 **Responsive** | Works on desktop and mobile |
| 🔒 **Privacy-First** | Everything runs in your browser — no data leaves your device |

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 3.4](https://tailwindcss.com/) + tailwindcss-animate |
| Components | [shadcn/ui](https://ui.shadcn.com/) (new-york style) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Notifications | [sonner](https://sonner.emilkowal.dev/) |
| Icons | [lucide-react](https://lucide.dev/) |
| Fonts | Inter (sans) + JetBrains Mono (mono) via next/font |
| i18n | Custom React Context (Bahasa Indonesia / English) |
| Utilities | clsx, tailwind-merge, class-variance-authority |

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css                    # Global styles, CSS variables, animations
│   ├── layout.tsx                     # Root layout (fonts, providers, header/footer)
│   ├── page.tsx                       # Landing page
│   └── playground/
│       └── page.tsx                   # 10-step interactive playground
├── components/
│   ├── landing.tsx                    # Hero, how-it-works, insights teaser, fun facts
│   ├── memory-pipeline.tsx            # Animated pipeline visualization
│   ├── memory-strength.tsx            # Visual strength meter
│   ├── forgetting-curve.tsx           # Interactive SVG forgetting curve
│   ├── recall-distortion.tsx          # Original vs distorted recall comparison
│   ├── site-header.tsx / site-footer.tsx
│   ├── language-toggle.tsx / theme-toggle.tsx
│   └── ui/ (badge, button, card, input, separator, sonner)
├── lib/
│   ├── data/
│   │   ├── scenarios.ts               # 6 scenarios with details (bilingual)
│   │   ├── insights.ts               # 3 educational insights (bilingual)
│   │   └── fun-facts.ts               # Bilingual fun facts
│   ├── i18n.tsx                       # Bilingual i18n system (id/en)
│   ├── site-config.ts                 # Site data, projects, universes
│   └── utils.ts                       # cn() utility
└── ...
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm, yarn, pnpm, or bun

### Development

```bash
# Clone the repo
git clone https://github.com/m45argaeth/ME.git
cd ME

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/m45argaeth/ME)

> 🚀 Deployed automatically to [Vercel](https://vercel.com/) on every push to `main`.

---

## 🔒 Privacy

**Everything runs in your browser.** No data is sent to any server. All scenario data and answers stay on your device. The forgetting curve and memory strength calculations are purely client-side.

---

## 🧩 Part of the "Sini Gajelasin" Series

ME is one of many educational playgrounds under the **[Sini Gajelasin](https://sinigajelasin.vercel.app)** hub — *Curious About Everything*.

### 🪐 EBN Universe — How Computers Process Data

| # | Playground | Topic | Status | Link |
|---|---|---|---|---|
| 1 | 🔢 **EBN** | Media → Numbers | 🟢 Live | [ebn-playground.vercel.app](https://ebn-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/EBN) |
| 2 | 🔤 **TtB** | Text → Binary | 🟢 Live | [ttb-playground.vercel.app](https://ttb-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/TtB) |
| 3 | 🔡 **Token Explorer** | Text → Tokens | 🟢 Live | [te-playground.vercel.app](https://te-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/TE) |
| 4 | 🎬 **Video Frame Explorer** | Video → Frames | 🟢 Live | [vfe-playground.vercel.app](https://vfe-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/VFE) |
| 5 | 🧠 **Embedding Explorer** | Words → Vectors | 🟢 Live | [ee-playground.vercel.app](https://ee-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/EE) |
| 6 | 💬 **Prompt Explorer** | Prompt → Tokens → Output | 🟡 WIP | — |
| 7 | 🤥 **Hallucination Explorer** | LLM Hallucination | 🟡 WIP | — |
| 8 | 📦 **Compression Explorer** | Data → Compression | 🟡 WIP | — |
| 9 | 🌐 **Internet Packet Explorer** | Data → Packets | 🟡 WIP | — |
| 10 | 🤖 **Human vs AI Explorer** | Human vs AI Processing | 🟡 WIP | — |

### 🧬 Human Mind Universe — How We Think

| # | Playground | Topic | Status | Link |
|---|---|---|---|---|
| 11 | 🔍 **Bias Detector** | Cognitive Biases | 🟢 Live | [bd-playground-snowy.vercel.app](https://bd-playground-snowy.vercel.app) · [GitHub](https://github.com/m45argaeth/BD) |
| 12 | 🧠 **Memory Explorer** | Memory Systems | 🟢 Live | [me-playground.vercel.app](https://me-playground.vercel.app) · [GitHub](https://github.com/m45argaeth/ME) |
| 13 | 🌀 **False Memory Explorer** | False Memories | 🟡 WIP | — |
| 14 | 👁️ **Attention Explorer** | Attention & Focus | 🟡 WIP | — |
| 15 | 💊 **Dopamine Explorer** | Dopamine Loops | 🟡 WIP | — |

---

## 👤 Author

**Arga** — [GitHub](https://github.com/m45argaeth) · [Twitter/X](https://x.com/sinigajelasin) · [Blog](https://www.kompasiana.com/argacahyanugraha6628)

Made with ❤️ as part of **[Sini Gajelasin](https://sinigajelasin.vercel.app)** — *Curious About Everything* 🔍
