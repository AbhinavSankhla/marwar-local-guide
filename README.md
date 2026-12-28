# MARWAR AI

> **Your Local Friend in the Blue City.**

**MARWAR AI** is a real-time conversational voice guide for **Jodhpur, Rajasthan**, built with Next.js, **Agora Conversational AI Engine**, and **Google Gemini Live**.

Talk naturally with **MARWAR** — your friendly Jodhpur local *dost* — in **English, Hindi, Hinglish, or Marwari** to discover iconic forts, hidden stepwells, authentic street food, famous shops, and Marwari culture.

---

## Features

- **Real-time Voice Conversations** — Low-latency speech-to-speech interaction powered by Agora RTC/RTM and Gemini Live.
- **MARWAR Local Guide Persona** (`lib/agent-persona.ts`) — Warm, conversational guide who greets you with *"Khamma Ghani Sa!"* and responds in the language you speak, naturally weaving in Marwari expressions.
- **Curated Jodhpur Knowledge** — Covers Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Mandore Gardens, Toorji Ka Jhalra, Ghanta Ghar & Sardar Market, Kaylana Lake, Rao Jodha Desert Rock Park, famous shops & markets (MV SPICES, J.G Art & Crafts, Shri Mishrilal Hotel, Surya Namkeen, Nai Sarak, Mochi Bazaar, Kapra Bazaar, Sarafa Bazaar, Sojati Gate Market), and authentic local food (Mirchi Bada, Pyaz/Mawa Kachori, Makhaniya Lassi, Dal Baati Churma, Rabri, Gatte Ki Sabzi, Ker Sangri, Bajre Ki Roti).
- **Jodhpur Blue City Theme** — Custom twilight Mehrangarh Fort backdrop (`public/jodhpur-bg.jpg`), glowing *jharokha* emblem (`public/marwar-emblem.jpg`), Blue City & sandstone-gold orb gradient, and frosted-glass dark UI.
- **Live Transcript & Latency Metrics** — Real-time conversation transcript over Agora RTM plus inline pipeline latency indicators.
- **Mic Permission Handling** — Friendly inline banner if browser microphone access is denied.
- **Multilingual Default Model** — Defaults to **Gemini Live 1** (`models/gemini-live-1`) so Hindi, Hinglish, Marwari, and English work out of the box.

---

## Prerequisites

- **Node.js 22+** and **pnpm** (or npm)
- An **Agora** account with an App ID & App Certificate ([Agora Console](https://console.agora.io/))
- A **Google API key** with access to Gemini Live models ([Google AI Studio](https://aistudio.google.com/apikey))

---

## Setup

```bash
cd marwar-agent
pnpm install
cp .env.local.example .env.local
```

Open `.env.local` and set your credentials:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_AGORA_APP_ID` | Agora App ID |
| `NEXT_AGORA_APP_CERTIFICATE` | Agora App Certificate (server-side only) |
| `GOOGLE_API_KEY` | Google API key (server-side only) |

*(If you scaffolded with `agora init marwar-agent --recipe agora-gemini-mllm-nextjs`, the Agora variables are filled in automatically — just add `GOOGLE_API_KEY`.)*

Start the development server:

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), click **Talk to MARWAR**, and **allow microphone access** when prompted by your browser.

---

## How It Works

1. The browser requests an RTC/RTM token and channel from `GET /api/generate-agora-token`.
2. `POST /api/invite-agent` spawns **MARWAR** in the channel using the `agora-agents` SDK with the selected Gemini Live model and persona from `lib/agent-persona.ts`.
3. MARWAR greets you first; live transcripts, agent state, latency metrics, and errors stream over **Agora RTM**.
4. Clicking **End Conversation** calls `POST /api/stop-conversation` to stop the agent cleanly.

---

## Models

The pre-call screen includes a model picker and optional thinking-level slider:

| Model | Model ID | SDK Class | Thinking Level | Notes |
| --- | --- | --- | --- | --- |
| **Gemini Live 1** *(default)* | `models/gemini-live-1` | `GeminiLive` | Optional | Multilingual (Hindi, Hinglish, Marwari, English) |
| Gemini Live Duplex 1 | `models/gemini-live-duplex-1` | `GeminiLiveDuplex` | Optional | Full-duplex, **English (en-US) only** |
| Gemini 4 Live | `gemini-4-live` | `GeminiLive` | Optional | |
| Gemini 3.8 Live | `models/gemini-3.8-live` | `GeminiLive` | Not supported | |
| Gemini 3.8 Extended Thinking | `models/gemini-3.8-live-extended-thinking` | `GeminiLive` | Optional | |

The default model is configured via `DEFAULT_MODEL` in `lib/gemini-live-models.ts`.

---

## Key Project Files

```text
marwar-agent/
├── app/
│   ├── api/
│   │   ├── generate-agora-token/route.ts
│   │   ├── invite-agent/route.ts
│   │   └── stop-conversation/route.ts
│   ├── globals.css                    # Jodhpur Blue City & sandstone-gold theme tokens
│   └── layout.tsx                     # Metadata ("MARWAR AI — Your Local Friend in the Blue City.")
├── components/
│   ├── ConversationComponent.tsx      # RTC/RTM session, visualizer, mic permission banner
│   ├── LandingPage.tsx                # Backdrop shell, session lifecycle, Agora footer
│   ├── QuickstartConversationLayout.tsx # MARWAR AI in-call header & layout
│   ├── QuickstartPreCallCard.tsx      # MARWAR AI card, prompt chips, model picker
│   └── QuickstartTranscriptPanel.tsx  # Frosted-glass live transcript
├── lib/
│   ├── agent-persona.ts               # MARWAR system prompt & greeting
│   └── gemini-live-models.ts          # Model list & DEFAULT_MODEL (Gemini Live 1)
└── public/
    ├── jodhpur-bg.jpg                 # Twilight Blue City & Mehrangarh Fort backdrop
    └── marwar-emblem.jpg              # MARWAR jharokha emblem
```

---

## Troubleshooting

- **Microphone `PERMISSION_DENIED` error**: Click the site settings icon next to `localhost:3000` in your browser address bar, set **Microphone → Allow**, and refresh. On macOS, also verify **System Settings → Privacy & Security → Microphone** allows your browser.
- **`Another next dev server is already running` / port 3000 in use**: Stop any existing `next dev` process (`Ctrl+C` in its terminal or `kill <PID>` printed by Next.js) before starting a new one.
- **Typecheck note**: Running `tsc --noEmit` passes for all `app/`, `components/`, and `lib/` files. The inherited `scripts/verify-api-contracts.ts` from the upstream Agora starter template still asserts the original Ada persona text.

---

## License

Licensed under the [MIT License](./LICENSE). Built for **DevFest Jodhpur 2026** with [Agora Conversational AI](https://www.agora.io/) and [Google Gemini Live](https://ai.google.dev/).
