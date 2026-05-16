# Peblo AI Notes Workspace

Peblo is a luxury, premium editorial-style AI-powered notes workspace. It features a modern, minimalist "museum" aesthetic, complete with AI summaries, task extraction, public sharing, and productivity insights.

## Features
- **AI Co-pilot**: Instant note summarization, action item extraction, and title suggestions powered by Gemini via OpenRouter.
- **Editorial Editor**: Distraction-free, beautiful typography utilizing TipTap and Tailwind CSS.
- **Productivity Dashboard**: Recharts-powered analytics for tracking your writing trends and AI usage.
- **Public Note Sharing**: Generate unique, read-only public URLs for your notes with seamless SEO Open Graph previews.
- **Full-Stack Persistence**: Next.js 16 App Router, Zustand, and Prisma (PostgreSQL) for a responsive, optimistic UI.

## Local Development Setup

1. **Clone & Install**
   ```bash
   git clone <repo_url>
   cd peblo-workspace
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` and fill in the required keys:
   ```bash
   cp .env.example .env
   ```

3. **Database Setup**
   Ensure you have a PostgreSQL instance running. Update the `DATABASE_URL` in your `.env`, then run:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run the Server**
   ```bash
   npm run dev
   ```

## Production Deployment (Vercel)

1. **Connect Repository**: Push your code to GitHub and import the project into Vercel.
2. **Environment Variables**: Add your `NEXTAUTH_SECRET`, `NEXTAUTH_URL` (your production Vercel URL), and `OPENROUTER_API_KEY` to the Vercel dashboard.
3. **PostgreSQL Setup**: 
   - Add the **Vercel Postgres** integration (or use Supabase/Neon).
   - Ensure the generated `DATABASE_URL` is available to the build environment.
4. **Build Command**: Set the custom build command to ensure Prisma generates the client:
   ```bash
   npx prisma generate && next build
   ```
5. **Deploy**: Vercel will automatically build and deploy your Next.js application.

## API Documentation

- `GET /api/notes`: Fetch all notes for the authenticated user.
- `POST /api/notes`: Create a new blank note.
- `PATCH /api/notes/:id`: Update an existing note (content, tags, archived status).
- `DELETE /api/notes/:id`: Permanently delete a note.
- `POST /api/notes/:id/generate-summary`: Trigger AI to generate a summary, action items, and title using OpenRouter.
- `POST /api/notes/:id/share`: Generate a unique public `shareId` for a note.

## Built With
- **Next.js 16.2.6** (React 19)
- **Tailwind CSS v4**
- **Zustand**
- **Prisma & PostgreSQL**
- **Framer Motion & Recharts**
- **Lucide Icons**
