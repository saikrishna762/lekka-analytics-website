# Lekka Analytics — Turning Data Into Decisions.

Enterprise-grade website and AI assistant platform for **Lekka Analytics**, delivering Data Analytics, Business Intelligence, Cloud Data Engineering, and Generative AI solutions for startups, small businesses, e-commerce brands, and growing companies.

---

## Architecture Overview (100% Free-Tier Compatible)

- **Frontend:** Next.js (App Router, TypeScript, static export `output: 'export'`), Tailwind CSS, Framer Motion, Lucide Icons — deployed on **Cloudflare Pages** (Free Tier).
- **Backend API:** Standalone TypeScript **Cloudflare Worker** (`worker/`) handling `/api/chat` and `/api/enquiries` with CORS allowlisting, payload validation, and zero secret exposure in frontend code (Free Tier: 100,000 requests/day).
- **AI Assistant:** **Lekka AI Assistant** powered by **Google Gemini API** (`gemini-2.5-flash`) exclusively on the Cloudflare Worker.
- **Database:** **Supabase PostgreSQL** (`supabase/migrations/001_create_enquiries.sql`) with Row Level Security (RLS) enabled so only the Cloudflare Worker service role inserts customer enquiries (Free Tier).
- **Version Control & CI:** **GitHub** + GitHub Actions CI.

---

## Project Structure

```text
website/
├── public/                              # Brand favicon & OpenGraph SVG
├── src/
│   ├── app/                             # Next.js App Router pages (Home, Services, Solutions, Projects, About, Contact)
│   ├── components/
│   │   ├── chat/                        # LekkaAssistant floating widget + inline enquiry capture
│   │   ├── layout/                      # Navbar, Footer, PageHeader
│   │   ├── sections/                    # ServicesGrid, SolutionsMatrix, BlueprintShowcase, ContactForm
│   │   ├── ui/                          # Badge, Button, Card, MotionPrimitives, SectionHeading
│   │   └── visualizations/            # Interactive Sample Data charts & SVG architecture diagrams
│   ├── data/                            # Structured services, segments, blueprints & site config
│   └── lib/                             # API client, SEO metadata builder, validation helpers
├── supabase/
│   └── migrations/001_create_enquiries.sql
├── worker/                              # Cloudflare Worker API Gateway (Gemini + Supabase)
│   ├── src/
│   ├── wrangler.toml
│   └── .dev.vars.example
├── .env.example
└── next.config.ts
```

---

## Local Development Setup

### 1. Prerequisites
- Node.js 20+ (LTS) and npm
- A free [Supabase](https://supabase.com) project
- A free [Google AI Studio (Gemini API)](https://aistudio.google.com) API key
- A free [Cloudflare](https://dash.cloudflare.com) account

### 2. Install Frontend Dependencies & Configure Env
```bash
npm install
cp .env.example .env.local
```

Update `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8787
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Run the frontend locally:
```bash
npm run dev
```

### 3. Configure Supabase Database
1. Open your Supabase project dashboard → **SQL Editor**.
2. Paste and run the contents of `supabase/migrations/001_create_enquiries.sql`.
3. Note your **Project URL** (`SUPABASE_URL`) and **service_role** key (`SUPABASE_SERVICE_ROLE_KEY`) from **Project Settings → API**. Never expose `service_role` in frontend `.env` files.

### 4. Run the Cloudflare Worker Locally
```bash
cd worker
npm install
cp .dev.vars.example .dev.vars
```
Fill in `worker/.dev.vars`:
```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```
Start the Worker dev server on `http://127.0.0.1:8787`:
```bash
npm run dev
```

---

## Verification Commands

### Frontend Checks
```bash
npm run lint
npx tsc --noEmit
npm run build
```
`npm run build` produces the static production bundle in `out/`.

### Worker Typecheck
```bash
cd worker
npm run typecheck
```

---

## Free-Tier Deployment Guide

### Step 1: Deploy the Cloudflare Worker API
1. Authenticate Wrangler (free Cloudflare account):
   ```bash
   cd worker
   npx wrangler login
   ```
2. Add production secrets securely (never committed to Git):
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler secret put SUPABASE_URL
   npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
   ```
3. Update `ALLOWED_ORIGINS` in `worker/wrangler.toml` to include your Cloudflare Pages URL (for example, `https://lekka-analytics.pages.dev` and your custom domain).
4. Deploy:
   ```bash
   npm run deploy
   ```
   Copy the deployed Worker URL (e.g. `https://lekka-analytics-api.<subdomain>.workers.dev`).

### Step 2: Push to GitHub & Deploy to Cloudflare Pages
1. Initialize and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Lekka Analytics website and Worker API"
   git branch -M main
   git remote add origin https://github.com/<your-org>/lekka-analytics-website.git
   git push -u origin main
   ```
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - Select your GitHub repository.
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables (Production & Preview):**
     - `NEXT_PUBLIC_API_BASE_URL` = your deployed Cloudflare Worker URL
     - `NEXT_PUBLIC_SITE_URL` = your production site URL
3. Trigger deployment. Every push to `main` automatically rebuilds and deploys globally.
