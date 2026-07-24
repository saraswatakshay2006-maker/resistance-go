# Resistance OS

> **"Don't manage tasks. Understand resistance."**

A production-quality web application that shifts the productivity paradigm from task management to behavior pattern analysis.

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | App Router, Server Components, API Routes |
| **React 19** | UI Components |
| **TypeScript** | Type Safety |
| **Tailwind CSS v4** | Styling & Design System |
| **shadcn/ui** | Component Library |
| **Framer Motion** | Animations |
| **Supabase** | Database, Auth, Storage |
| **Zod** | Schema Validation |
| **React Hook Form** | Form Management |
| **Recharts** | Data Visualization |
| **Lucide React** | Icons |
| **next-themes** | Dark/Light Mode |

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.17
- **npm** ≥ 9
- **Supabase** project (free tier works)

### Installation

```bash
# Clone / navigate to the project
cd resistance-os

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file based on `.env.local.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Development

```bash
# Start dev server
npm run dev

# Type checking
npx tsc --noEmit

# Linting
npm run lint

# Production build
npm run build
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth pages (login, register, etc.)
│   ├── (dashboard)/        # Protected dashboard pages
│   ├── globals.css         # Design system
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── not-found.tsx       # 404
│   ├── error.tsx           # Error boundary
│   └── loading.tsx         # Loading state
├── components/
│   ├── animations/         # Framer Motion primitives
│   ├── layout/             # Sidebar, Header, AppShell
│   ├── shared/             # Skeletons, Empty States, Errors
│   └── ui/                 # shadcn/ui components
├── features/               # Feature-based modules
│   ├── auth/
│   ├── resistance/
│   ├── analytics/
│   ├── journal/
│   ├── timeline/
│   └── settings/
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and config
│   └── supabase/           # Supabase client setup
├── providers/              # React context providers
├── schemas/                # Zod validation schemas
├── services/               # API service layer
└── types/                  # TypeScript type definitions
```

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Set environment variables in Vercel Dashboard → Settings → Environment Variables.

## License

Private — All rights reserved.
