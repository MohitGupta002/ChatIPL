# 🏏 ChatIPL — AI Cricket Data Analyst

> **An Agentic AI-powered cricket companion for IPL fans.**
> Built for the **GDG IPL Tech Fiesta 2026** 🏆

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Gemini](https://img.shields.io/badge/Gemini_2.0-Flash-blue?logo=google)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss)

---

## ✨ Features

### 🤖 AI-Powered Cricket Chat
- **Gemini 2.0 Flash** integration for intelligent, contextual responses
- **Real IPL dataset** — 182 players with comprehensive batting & bowling stats
- Full conversation memory — AI remembers previous questions
- Cricket commentator personality with excitement ratings

### 🏏 Match Awareness
- **Live match sidebar** with scores, upcoming matches, and recent results
- **Click any match** to set context — AI answers in that match's context
- **Match context banner** shows currently focused match
- Dynamic points table with playoff zone highlighting

### 🎮 Fun Features
- **Excitement Meter** — Dynamic 1-10 scale with color-coded progress bar
- **Bhopal Fan Mode** — Hindi slang, extra passion, Bhopali cricket culture
- **8+ Quick Suggestions** — One-tap smart prompts
- **Typing Animation** — Rotating cricket-themed messages while AI thinks
- **Player Browser** — Browse all 182 players by team, click to query

### 💅 Premium Design
- Dark cricket-themed UI (black, emerald green, gold accents)
- Smooth entrance animations on messages
- Glassmorphism effects with backdrop blur
- Rich markdown rendering (bold, bullets, headers, code)
- Fully responsive — works beautifully on mobile & desktop
- Custom scrollbar and hide-scrollbar utilities

---

## 🏗️ Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js App Router)"]
        UI["ChatInterface"]
        SB["Sidebar"]
        CB["ChatBubble"]
        EM["ExcitementMeter"]
        TI["TypingIndicator"]
    end

    subgraph Data["Data Layer"]
        IPL["iplData.json<br/>Matches & Standings"]
        DS["players-dataset.json<br/>182 Real Players"]
        DT["dataset.ts<br/>Typed Utilities"]
        IDA["ipl-data.ts<br/>Season Context"]
    end

    subgraph Backend["API Route (/api/chat)"]
        SP["System Prompt<br/>+ Match Context<br/>+ Player Data"]
        GEM["Gemini 2.0 Flash"]
        MOCK["Mock Handler<br/>Fallback"]
    end

    UI -->|useChat| Backend
    SB -->|Match Selection| UI
    SB -->|Player Click| UI
    UI --> CB
    UI --> EM
    UI --> TI

    Backend --> SP
    SP --> GEM
    SP --> MOCK
    DT --> SP
    IDA --> SP
    IPL --> IDA
    DS --> DT
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **pnpm**
- **Gemini API Key** (optional — app works without it using mock data)

### Installation

```bash
# Clone / navigate to project
cd ChatIPL

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add your Gemini API key to .env.local (optional)

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Optional | Gemini API key for real AI responses |

> **Note:** The app works fully without an API key using the built-in mock handler with real IPL player data.

---

## 📊 Dataset

The app includes **real IPL player data** from the `data/` folder:

| File | Description | Size |
|---|---|---|
| `IPL dataset final.csv` | 182 players with full batting & bowling stats | 27KB |
| `IPL.csv` | Ball-by-ball IPL match data (2008-2024) | 110MB |

### Player Data Fields
- **Batting**: Matches, Innings, Runs, Average, Strike Rate, Fours, Sixes, Fifties, Hundreds
- **Bowling**: Wickets, Economy, Average, Strike Rate, 4-wicket & 5-wicket hauls
- **Meta**: Team, Role, Country, Age, Captain Experience, Auction Price

---

## 🎯 Demo Guide

### Quick Demo Flow (2 minutes)

1. **Welcome Screen** — Show the animated logo, rotating fun facts, and suggestion chips
2. **Ask a Question** — Click "Today's live match update" → shows live CSK vs MI score
3. **Player Stats** — Type "Tell me about Kohli" → rich player card with real stats
4. **Match Context** — Click CSK vs MI in sidebar → match banner appears
5. **Contextual Follow-up** — Ask "Who will win?" → response tied to selected match
6. **Player Browser** — Expand "Players" in sidebar → click any player → auto-query
7. **Bhopal Mode** — Toggle on → responses get Bhopali flair
8. **Clear Chat** — Click trash icon → fresh start

### Sample Queries to Try

| Query | Expected Response |
|---|---|
| "What's the score?" | Live match update with scores |
| "Tell me about Bumrah" | Full batting/bowling stats card |
| "Who has the most sixes?" | Top 5 six-hitters from real data |
| "Orange cap race?" | Top run scorers with averages |
| "Most expensive players" | Auction prices from dataset |
| "Tell me about CSK" | Team overview + squad + standings |
| "Points table" | Full IPL 2026 standings |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** (App Router) | Full-stack React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Utility-first styling |
| **Gemini 2.0 Flash** | AI language model |
| **Vercel AI SDK v6** | Chat streaming protocol |
| **Lucide React** | Icon system |

---

## 📁 Project Structure

```
ChatIPL/
├── data/                        # Raw CSV datasets
│   ├── IPL dataset final.csv    # 182 players (used)
│   └── IPL.csv                  # Ball-by-ball data
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts    # API endpoint (Gemini + fallback)
│   │   ├── globals.css          # Animations & design system
│   │   ├── layout.tsx           # Root layout with SEO
│   │   └── page.tsx             # Home page
│   ├── components/
│   │   ├── ChatInterface.tsx    # Main chat UI
│   │   ├── Sidebar.tsx          # Match + Player browser
│   │   ├── ChatBubble.tsx       # Message rendering
│   │   ├── ExcitementMeter.tsx  # Vibe bar
│   │   └── TypingIndicator.tsx  # Animated typing dots
│   ├── data/
│   │   ├── dataset.ts           # Real player data utilities
│   │   ├── ipl-data.ts          # Season mock data
│   │   ├── iplData.json         # Teams & matches
│   │   └── players-dataset.json # 182 players (generated)
│   └── lib/
│       ├── mock-handler.ts      # Keyword-based fallback
│       └── system-prompt.ts     # Gemini system prompt
└── .env.local                   # API keys
```

---

## 👥 Credits

Built with ❤️ for the **GDG IPL Tech Fiesta 2026**

**Powered by:**
- Google Gemini 2.0 Flash
- Vercel AI SDK
- Next.js by Vercel

---

*ChatIPL — Your Ultimate IPL Buddy! 🏏🔥*
