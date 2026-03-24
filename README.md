# COWOS — CEO Operating Web OS

A daily execution system for solo founders and small marketing agencies.  
Replaces Notion for daily operations: tasks, projects, CRM, content, KPIs, and finance.

## Features

- **Dashboard** — Today Focus (max 5), overdue alerts, analytics rings, revenue tracking
- **Tasks** — List / Kanban / Table views, checklist-based progress, assignments, deep work tagging
- **Projects** — Auto-progress from tasks, full inline editing, team assignments, linked content
- **CRM** — Kanban pipeline (drag & drop), contact info, activity logs, deal tracking
- **Content** — Idea → Draft → Ready → Posted pipeline, platform + format tagging
- **KPIs** — Weekly metrics with bar charts (revenue, leads, content, deals)
- **Finance** — Income & expenses, paid/pending toggle, CSV export
- **Notifications** — In-app alerts, browser push notifications, overdue auto-detection
- **Claude AI** — Chat modal with Anthropic API integration for task prioritization
- **Settings** — Workspace config, user profile, notification controls, integration management
- **Command Palette** — ⌘K search across tasks, projects, leads + quick actions
- **Responsive** — Mobile-optimized layout

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## Deploy to Vercel

```bash
# Option A: Vercel CLI
npm i -g vercel
vercel

# Option B: GitHub → Vercel
# 1. Push to GitHub
# 2. Go to vercel.com → Import → Select repo
# 3. Deploy (zero config needed)
```

## Deploy to GitHub

```bash
git init
git add .
git commit -m "COWOS v1.0 — CEO Operating Web OS"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cowos.git
git push -u origin main
```

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** (Client Components)
- **Instrument Sans** (Typography)
- **Zero external UI dependencies** (inline SVG icons, custom components)

## Claude AI Integration

1. Go to Settings → Integrations → Claude AI → Connect
2. Enter your Anthropic API key (sk-ant-...)
3. Click "Open Chat" to start AI-powered workspace analysis

The AI has context on your tasks, projects, CRM pipeline, and content — 
it can prioritize, summarize, draft content, and suggest improvements.

## Project Structure

```
cowos/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles
│   │   ├── layout.js        # Root layout
│   │   └── page.js          # Entry point
│   └── components/
│       └── COWOS.jsx         # Full application (1900+ lines)
├── public/
│   └── favicon.svg
├── package.json
├── next.config.js
└── README.md
```

## Architecture Notes

- Single-file component architecture for maximum portability
- All state managed with React useState/useMemo/useCallback
- No external state management library needed at current scale
- Data seeded with realistic project data (GPSC, ORA, AMH, Autograph, TacticsGroupCo)
- Ready for Supabase backend migration (schema available separately)

## License

MIT
