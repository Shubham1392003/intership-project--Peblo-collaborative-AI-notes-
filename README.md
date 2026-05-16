<div align="center">

# 🪨 Peblo — AI Notes Workspace

### Write, Think, and Create with Your AI Co-pilot

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen?style=for-the-badge&logo=vercel)](https://intership-project-peblo-collaborati.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://prisma.io/)
[![OpenRouter](https://img.shields.io/badge/OpenRouter_AI-6C47FF?style=for-the-badge&logo=openai&logoColor=white)](https://openrouter.ai/)

*A luxury, editorial-style AI-powered notes workspace. Summarize notes, extract action items, improve writing quality, share publicly, and track your productivity — all in one beautifully crafted platform.*

</div>

---

## ✨ Features at a Glance

<table>
<tr>
<td width="50%">

### 🎯 Core Features
- 📝 **Rich Text Editor** — TipTap-powered with full formatting support
- 🤖 **AI Co-pilot** — Summaries, action items & title suggestions via Gemini 2.5 Flash
- ✍️ **AI Writing Improver** — Fix grammar, expand ideas & replace with a click
- 🔍 **Instant Search** — Debounced full-text search across all notes
- 🏷️ **Tag & Category System** — Organize with pills and filter views
- 🗄️ **Smart Archiving** — Archive/restore notes with animated filtering

</td>
<td width="50%">

### 🚀 Advanced Features
- 🌐 **Public Note Sharing** — Unique share IDs with Open Graph SEO previews
- 📊 **Productivity Insights Dashboard** — Recharts-powered analytics & activity heatmap
- 🔐 **Authentication** — JWT-based login/signup with NextAuth
- 👤 **User Profiles** — Update name, change password, avatar initials
- 🔔 **Auth-Aware Navbar** — Dynamic profile dropdown vs. login/signup CTAs
- 📱 **Fully Responsive** — Mobile drawer, tablet, and desktop layouts

</td>
</tr>
</table>

---

## 🚀 Tech Stack

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

</div>

### Frontend
- **Next.js 16.2.6** (App Router, React 19, Turbopack)
- **TypeScript** throughout — strict, safe, and scalable
- **Tailwind CSS v4** with a fully custom design system (pure CSS, no `@apply` conflicts)
- **TipTap 3** — rich text editor with placeholder, typography & bubble menu extensions
- **Framer Motion 12** — staggered gallery, panel slide-ins, counter animations
- **Recharts** — area charts, bar charts, activity timeline in the Insights Dashboard
- **Zustand** — global state management with optimistic UI updates
- **Sonner** — premium toast notifications

### Backend & Database
- **Next.js API Routes** — fully serverless, edge-compatible endpoints
- **Prisma 6** ORM with **PostgreSQL** (Vercel Postgres / Neon / Supabase compatible)
- **NextAuth v5** — JWT session strategy with credentials provider
- **bcryptjs** — secure password hashing (12 rounds)
- **Zod** — schema validation on every API input

### AI Integration
- **OpenRouter API** — routes to **Google Gemini 2.5 Flash**
- Smart prompt engineering returning structured JSON
- Auto-retry with exponential backoff (2 retries)
- Graceful fallback if AI is unavailable

---

## 📂 Project Structure

```
peblo-workspace/
│
├── 📁 prisma/
│   └── schema.prisma          # PostgreSQL schema (User, Note, AIUsage, Sessions)
│
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📁 api/
│   │   │   ├── auth/           # NextAuth handler + /register route
│   │   │   ├── notes/          # CRUD, generate-summary, share endpoints
│   │   │   └── settings/       # Profile & password update routes
│   │   ├── 📁 workspace/       # Main editor workspace (SSR-safe)
│   │   ├── 📁 manifesto/       # Premium editorial manifesto page
│   │   ├── 📁 pricing/         # Pricing page with yearly/monthly toggle
│   │   ├── 📁 settings/        # User settings & account management
│   │   ├── 📁 shared/[shareId] # Public read-only note view (Open Graph SEO)
│   │   ├── 📁 login/           # Auth page with show/hide password
│   │   ├── 📁 signup/          # Two-column signup with value proposition
│   │   ├── error.tsx           # Global error boundary (React 19)
│   │   ├── loading.tsx         # Global loading boundary
│   │   ├── layout.tsx          # Root layout with AuthProvider
│   │   └── globals.css         # Full design system (tokens, components, animations)
│   │
│   ├── 📁 components/
│   │   ├── 📁 ai/
│   │   │   └── AIPanel.tsx     # Co-pilot sidebar (summary, actions, improved writing)
│   │   ├── 📁 dashboard/
│   │   │   └── InsightsDashboard.tsx # Recharts analytics + activity timeline
│   │   ├── 📁 editor/
│   │   │   └── Editor.tsx      # TipTap rich text editor
│   │   └── 📁 layout/
│   │       ├── Navbar.tsx      # Auth-aware sticky navbar with mobile drawer
│   │       └── AuthProvider.tsx # NextAuth SessionProvider wrapper
│   │
│   ├── 📁 lib/
│   │   ├── auth.ts             # NextAuth config, Prisma singleton
│   │   ├── gemini.ts           # OpenRouter/Gemini AI integration & prompt builder
│   │   └── utils.ts            # cn() utility
│   │
│   ├── 📁 services/
│   │   └── noteService.ts      # Data access layer (CRUD + share logic)
│   │
│   ├── 📁 store/
│   │   └── useStore.ts         # Zustand store (notes, views, search, AI actions)
│   │
│   └── proxy.ts                # Edge middleware (auth guards & redirects)
│
├── .env.example                # Required environment variables template
├── README.md                   # You are here!
└── package.json                # Scripts include prisma generate in build
```

---

## 🛠️ How It Works

### 1️⃣ **Note Creation & Auto-Save**
```
Create Note → TipTap Editor (rich text)
     ↓
Debounced 1.2s Auto-Save → PATCH /api/notes/:id
     ↓
Zustand store updates optimistically (no loading states)
```

### 2️⃣ **AI Co-pilot Pipeline**
```typescript
// src/lib/gemini.ts — structured prompt to Gemini 2.5 Flash
const prompt = `Analyze the following note and return JSON with:
- "summary": 2-3 sentence professional summary
- "action_items": array of concrete tasks
- "suggested_title": editorial title (3-7 words)
- "improved_content": corrected, expanded version in HTML`;

// POST /api/notes/:id/generate-summary
// → OpenRouter → Gemini 2.5 Flash → JSON parsed → saved to DB
```

### 3️⃣ **AI Writing Improver**
```
Click "Analyze with AI" in the AI Panel sidebar
     ↓
AI returns improved_content (grammar-fixed, expanded, HTML-formatted)
     ↓
User previews in collapsible "Improved Writing" section
     ↓
Click "Replace Note with Improved Version"
     ↓
handleUpdateNote() → debounced persist → DB updated
```

### 4️⃣ **Public Note Sharing**
```typescript
// POST /api/notes/:id/share
// Generates a unique shareId (crypto.randomUUID())
// Stores in DB, returns shareId

// Public page: /shared/[shareId]
// - No auth required
// - Renders note with AI summary
// - generateMetadata() injects Open Graph + Twitter Card
// - Copy link button with clipboard API + success toast
```

### 5️⃣ **Productivity Insights Dashboard**
```
Click "Insights" in workspace sidebar
     ↓
InsightsDashboard reads directly from Zustand store (instant, no API call)
     ↓
Recharts AreaChart → Weekly activity (notes edited per day)
Recharts BarChart  → Top tags by frequency
Activity Timeline  → 8 most recent notes with AI summary peeks
KPI Cards          → Total notes, AI-enhanced %, tag count, archives
```

---

## 🎨 Design System

Peblo uses a fully custom CSS design system with warm editorial aesthetics:

```css
/* Warm ecru base palette */
--background: 42 20% 91%;     /* #EAE5D8 — warm ecru */
--foreground: 240 10% 11%;    /* #191922 — deep ink */
--card:       40 30% 97%;     /* warm white surfaces */

/* Premium component classes (Tailwind v4 compatible) */
.peblo-button          /* Spring-physics press with shadow lift */
.peblo-button-outline  /* Bordered ghost with border-color transition */
.peblo-card            /* Rounded 32px surface with hover shadow elevation */
.peblo-skeleton        /* Shimmer loading animation */
.peblo-heading-1       /* Fluid clamp() type scale */
```

**Inspired by:** Linear, Notion, museum gallery websites, luxury editorial SaaS

---

## 📊 Database Schema

```sql
-- Users (NextAuth compatible)
CREATE TABLE "User" (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT UNIQUE,
  password TEXT, image TEXT,
  createdAt TIMESTAMP, updatedAt TIMESTAMP
);

-- Notes
CREATE TABLE "Note" (
  id TEXT PRIMARY KEY,
  title TEXT DEFAULT 'Untitled',
  content TEXT,
  tags TEXT,                    -- JSON array stored as string
  category TEXT,
  archived BOOLEAN DEFAULT false,
  shareId TEXT UNIQUE,          -- Public sharing URL token
  aiSummary TEXT,               -- Gemini-generated summary
  aiActionItems TEXT,           -- JSON array of action items
  aiSuggestedTitle TEXT,        -- AI-suggested editorial title
  authorId TEXT REFERENCES "User"(id) ON DELETE CASCADE,
  createdAt TIMESTAMP, updatedAt TIMESTAMP
);

-- AI Usage Tracking
CREATE TABLE "AIUsage" (
  id TEXT PRIMARY KEY,
  noteId TEXT REFERENCES "Note"(id) ON DELETE CASCADE,
  summaryCount INTEGER DEFAULT 0,
  createdAt TIMESTAMP
);
```

---

## 🚧 Setup & Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database (Neon / Supabase / Vercel Postgres — all free tiers work)
- OpenRouter API key (free at [openrouter.ai](https://openrouter.ai))

### 1. Clone the Repository
```bash
git clone https://github.com/Shubham1392003/intership-project--Peblo-collaborative-AI-notes-.git
cd "intership project [Peblo collaborative AI notes]"
```

### 2. Install Dependencies
```bash
npm install
# Prisma client is auto-generated via postinstall hook
```

### 3. Environment Variables
```bash
cp .env.example .env
```

Fill in your `.env`:
```env
# PostgreSQL connection string
DATABASE_URL="postgresql://user:password@host:5432/peblo?schema=public"

# NextAuth — generate secret: openssl rand -base64 32
NEXTAUTH_SECRET="your_secure_random_string"
NEXTAUTH_URL="http://localhost:3000"

# OpenRouter (Gemini 2.5 Flash)
OPENROUTER_API_KEY="sk-or-v1-..."
```

### 4. Push Database Schema
```bash
npx prisma db push
```

### 5. Run the Development Server
```bash
npm run dev
```
Visit `http://localhost:3000`

---

## ☁️ Vercel Deployment

### 1. Set Environment Variables in Vercel Dashboard

| Variable | Value |
|---|---|
| `DATABASE_URL` | Your PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Strong random secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` |
| `OPENROUTER_API_KEY` | Your OpenRouter key |

### 2. Build Command (auto-configured in `package.json`)
```bash
prisma generate && next build
```
> Prisma client is generated automatically before every Vercel build.

### 3. Push Schema to Production DB
```bash
# Run once with your production DATABASE_URL
$env:DATABASE_URL="postgresql://..." ; npx prisma db push
```

### 4. Deploy
```bash
git push origin main
# Vercel auto-deploys on every push
```

---

## 🌐 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/notes` | ✅ | Fetch all notes for authenticated user |
| `POST` | `/api/notes` | ✅ | Create a new blank note |
| `PATCH` | `/api/notes/:id` | ✅ | Update note content, tags, title, archived |
| `DELETE` | `/api/notes/:id` | ✅ | Permanently delete a note |
| `POST` | `/api/notes/:id/generate-summary` | ✅ | Trigger Gemini AI analysis |
| `POST` | `/api/notes/:id/share` | ✅ | Generate a unique public shareId |
| `POST` | `/api/auth/register` | ❌ | Create a new user account |
| `POST` | `/api/auth/signin` | ❌ | NextAuth credentials login |
| `PATCH` | `/api/settings/profile` | ✅ | Update display name |
| `PATCH` | `/api/settings/password` | ✅ | Change password (bcrypt verified) |

---

## 💡 Key Features Breakdown

### 🤖 AI Co-pilot (Gemini 2.5 Flash)
- Structured prompt engineering returns JSON with 4 fields simultaneously
- Auto-retry with exponential backoff (×2, 600ms base delay)
- **Writing Improver**: AI returns corrected + expanded HTML, user previews before applying
- Results cached in database — re-analyze anytime

### 🔍 Advanced Note Discovery
- **Instant search** across title, content, and tags (debounced 300ms)
- **Sort options**: Recently updated, Oldest first, Alphabetical
- **Filter pills**: Active filter chips with one-click dismiss
- **Archive view**: Separate archived notes section

### 🌐 Public Sharing & SEO
- Unique `shareId` generated with `crypto.randomUUID()`
- `/shared/[shareId]` — public, no auth required
- `generateMetadata()` dynamically injects Open Graph + Twitter Card metadata using AI summary
- Read-only museum-style layout with premium typography

### 📊 Insights Dashboard
- Zero-latency: reads directly from Zustand store (no extra API calls)
- **Activity Trend**: Area chart of notes edited per day (last 7 days)
- **Tag Distribution**: Bar chart of most-used tags
- **AI Usage**: Percentage of notes with AI summaries
- **Activity Timeline**: Recent notes with AI summary previews

---

## 🔒 Security

- **JWT sessions** via NextAuth (server-side, httpOnly cookies)
- **Bcrypt** password hashing (12 salt rounds)
- **Route-level auth guards** via Next.js Edge Middleware
- **API-level auth checks** on every protected endpoint
- **Zod validation** on every API request body
- **Prisma parameterized queries** — no SQL injection possible
- **NEXTAUTH_URL** enforced to prevent session fixation

---

## 👨‍💻 Author

<div align="center">

### **Developed & Built by Shubham Madhav Kendre**

*AI/ML & Full Stack Developer*

[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](https://sk-coral.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Shubham1392003)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/shubham.x003/)

</div>

---

<div align="center">

### ⭐ Star this repo if you found it helpful!

**Made with ❤️ and lots of ☕**

*Built with Next.js 16 · Gemini 2.5 Flash · Prisma · Framer Motion · Recharts*

</div>
