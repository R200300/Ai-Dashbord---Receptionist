# Receptionly — AI Receptionist SaaS Dashboard

A production-quality dashboard interface for an AI automation agency serving dental clinics in the USA. This repository currently contains **Phase 1: the complete dashboard UI with synthetic demo data**.

No API keys, Supabase project, Retell account, calendar provider or Stripe account is required to preview it.

> **Demo data notice:** Every clinic, caller, patient, appointment, call and performance number in this project is synthetic. The interface never claims that Retell AI or any other integration is live.

---

## What is included in Phase 1

- Responsive SaaS dashboard with a dark navy sidebar and purple/blue accents
- Overview page with 8 KPI cards, 5 charts and a recent calls table
- Clinic management interface with search, status filters and an add-clinic dialog
- AI agent management with search, status filters and a create-draft-agent dialog
- Phone number inventory
- Call history with search, clinic/outcome filters, pagination and a call-detail panel
- Appointment management with filters and local cancel/reschedule actions
- Analytics page with date controls, charts, clinic breakdown and export UI
- Per-clinic knowledge base interface with safety guidance
- Integrations page that clearly distinguishes demo, connected and not-connected states
- Billing and usage page with plan, minute usage and invoice history
- Team members and role descriptions
- Organization, pricing, notification and security settings
- Loading skeleton, responsive tables, dialogs, badges and empty states
- Caller numbers masked in the demo data

## Technology

| Layer | Choice |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui-compatible local primitives |
| Icons | Lucide React |
| Charts | Recharts |
| Data | Local synthetic TypeScript data |
| Hosting target | Vercel |

Phase 1 uses local components that follow shadcn/ui conventions and include a `components.json` file. A later phase can replace them with generated shadcn components without changing page structure.

---

## Run the dashboard on your computer

### 1. Install Node.js

Install the current **Node.js LTS** version from [nodejs.org](https://nodejs.org). This also installs `npm`.

### 2. Open a terminal in the project folder

If you downloaded a ZIP, extract it first. Then open Terminal (Mac) or Command Prompt/PowerShell (Windows) inside the `ai-receptionist-dashboard` folder.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the dashboard

Visit [http://localhost:3000](http://localhost:3000). You will be redirected to `/dashboard`.

No `.env` file is needed for Phase 1.

### 6. Run the quality checks

```bash
npm run typecheck
npm run build
```

`typecheck` checks TypeScript. `build` creates a production build and catches Next.js errors.

---

## Project structure

```text
ai-receptionist-dashboard/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx          Dashboard shell and protected-layout placeholder
│   │   ├── loading.tsx         Loading skeleton
│   │   ├── dashboard/          Overview
│   │   ├── clinics/            Clinic management
│   │   ├── agents/             AI agent management
│   │   ├── phone-numbers/      Number inventory
│   │   ├── calls/              Call history
│   │   ├── appointments/       Appointment management
│   │   ├── analytics/          Reporting
│   │   ├── knowledge-base/     Clinic-approved knowledge
│   │   ├── integrations/       Connection status
│   │   ├── billing/            Plan and usage
│   │   ├── team/               Team and roles
│   │   └── settings/           Agency configuration
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                Redirects to /dashboard
├── components/
│   ├── ui/                     Reusable UI primitives
│   ├── charts.tsx              Recharts client components
│   ├── app-sidebar.tsx
│   ├── topbar.tsx
│   ├── dashboard-shell.tsx
│   └── ...                     Feature components
├── lib/
│   ├── demo-data.ts            All synthetic records
│   ├── navigation.ts
│   └── utils.ts
├── types/
│   └── index.ts
├── .env.example
├── components.json
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Demo behavior and limitations

- The add-clinic and create-agent dialogs update local React state only. Refreshing the page resets them.
- Appointment cancel/reschedule actions are local previews.
- Search, filters and pagination work against the synthetic records.
- No data is transmitted to a server.
- Buttons that require a live integration are intentionally disabled or labeled as previews.
- No protected health information is stored.

## Security commitments for later phases

The current UI is deliberately structured for secure server-side work:

- Supabase service-role keys must only exist in server code.
- Retell API calls must be made from server-side modules.
- Retell webhooks must be signature-verified before storing a call.
- All API inputs must be validated with Zod.
- Every tenant table must use `organization_id` and Row Level Security.
- Admin and billing routes must be role-protected.
- Appointment confirmation must come from the scheduling provider, not the UI.
- Recordings and patient details must only be shown to authorized users.
- Caller numbers should remain masked unless a legitimate operational need exists.

---

## Environment variables and credentials checklist

**None of these are required for Phase 1.** Add them only in the phase that needs them. Never paste private keys into chat, source code, screenshots or client components.

| Variable | Purpose | Where to obtain it | Configure in | Required now? | Server-side only? |
|---|---|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Public base URL used in redirects and links | Your deployed domain | Vercel env vars / `.env.local` | No | No |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project API URL | Supabase → Project Settings → API | Vercel / `.env.local` | No | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-safe Supabase client key | Supabase → Project Settings → API | Vercel / `.env.local` | No | No |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged server operations and webhooks | Supabase → Project Settings → API | Vercel (server env) | No | **Yes** |
| `RETELL_API_KEY` | Create and manage Retell agents and calls | Retell AI dashboard → API Keys | Vercel (server env) | No | **Yes** |
| `RETELL_WEBHOOK_SECRET` | Verify Retell webhook signatures | Retell AI webhook configuration | Vercel (server env) | No | **Yes** |
| `CALCOM_API_KEY` | Appointment availability and booking | Cal.com → Developer/API settings | Vercel (server env) | No | **Yes** |
| `STRIPE_SECRET_KEY` | Subscriptions, invoices and usage billing | Stripe Dashboard → Developers → API keys | Vercel (server env) | No | **Yes** |
| `STRIPE_WEBHOOK_SECRET` | Verify Stripe billing webhooks | Stripe Dashboard → Webhooks | Vercel (server env) | No | **Yes** |

Use `.env.example` as the template. It contains placeholders only and no real credentials.

---

## Deploy to Vercel

1. Create a free [Vercel](https://vercel.com) account.
2. Push this folder to a GitHub repository.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Vercel should detect Next.js automatically.
5. Keep the default build command: `npm run build`.
6. Add environment variables later, when a phase requires them. Never add service-role or provider secrets with a `NEXT_PUBLIC_` prefix.
7. Click **Deploy**.
8. Add your Vercel URL to `NEXT_PUBLIC_APP_URL` after the first deployment.

---

## Phase roadmap

1. **Phase 1 — Dashboard UI with demo data (complete)**
2. Phase 2 — Supabase schema, Row Level Security, authentication and role-based access
3. Phase 3 — Clinic, agent, phone number and knowledge base CRUD
4. Phase 4 — Retell AI agent provisioning, webhooks, call sync and recordings
5. Phase 5 — Cal.com / Google Calendar appointment booking and confirmation handling
6. Phase 6 — Usage tracking, Stripe billing, analytics exports and audit logs
7. Phase 7 — Testing, accessibility review, monitoring, backups and launch checklist

---

## Beginner glossary

- **Next.js App Router:** The system that turns folders inside `app/` into website pages.
- **Component:** A reusable piece of interface, such as a card or table.
- **Supabase:** A hosted PostgreSQL database with authentication and security rules.
- **Row Level Security (RLS):** Database rules that stop one clinic from seeing another clinic's data.
- **Retell AI:** The voice platform that answers phone calls with an AI agent.
- **Webhook:** A secure message sent by a service when something happens, such as a completed call.
- **Environment variable:** A private configuration value stored outside the codebase.

---

## Support checklist before Phase 2

- Confirm Node.js LTS is installed.
- Run `npm install`.
- Run `npm run dev` and review every sidebar page.
- Run `npm run typecheck` and `npm run build`.
- Create a Supabase project when you are ready for Phase 2.
- Do not send API keys through chat or email.
