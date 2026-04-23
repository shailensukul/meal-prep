# Diet Tracker

A React + Supabase app to track progress on the 85→75 kg (his) and 88→65 kg (hers) diet plans, with shared meal planning, shopping list, and progress charts.

---

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Supabase** — Auth (Google OAuth) + PostgreSQL + Realtime
- **React Router v6** — client-side routing
- **Recharts** — progress charts
- Deployed to **Vercel** (or any static host)

---

## Setup — step by step

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project — choose the **Sydney** region (closest to Melbourne)
3. Note your **Project URL** and **anon public key** (Settings → API)

### 2. Run the database schema

1. In Supabase dashboard → **SQL Editor**
2. Paste the contents of `supabase/schema.sql`
3. Click **Run** — this creates all tables, RLS policies, and triggers

### 3. Enable Google OAuth

1. Supabase dashboard → **Authentication** → **Providers** → **Google**
2. Toggle **Enable Google provider**
3. Go to [Google Cloud Console](https://console.cloud.google.com)
4. Create a new project → **APIs & Services** → **Credentials** → **OAuth 2.0 Client ID**
5. Application type: **Web application**
6. Authorised redirect URIs: add `https://<your-project-ref>.supabase.co/auth/v1/callback`
7. Copy the **Client ID** and **Client Secret** back into Supabase

### 4. Configure the app

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

### 6. First sign-in

- Sign in with your Google account
- You'll be redirected to the **onboarding screen** — choose His or Hers plan and confirm your start/goal weights
- Your wife does the same on her device — she'll get her own data partition automatically

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set the environment variables in the Vercel dashboard (Settings → Environment Variables):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Add your Vercel deployment URL to:
- Supabase → Authentication → URL Configuration → **Site URL**
- Google Cloud Console → OAuth 2.0 → Authorised redirect URIs (add `https://your-app.vercel.app`)

---

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — stats, quick log, goal progress |
| `/shared-plan` | Shared 7-day meal plan with his/hers portions |
| `/his-plan` | His individual plan — Phase 1 & 2 |
| `/her-plan` | Her individual plan — Phase 1, 2 & 3 |
| `/shopping` | Combined shopping list with checkboxes |
| `/progress` | Weight, BP and calorie charts |
| `/guidance` | Dietician principles and snack ideas |

---

## Database schema

| Table | Purpose |
|---|---|
| `profiles` | Extended user data (role, start/goal weight, current phase) |
| `weight_logs` | Daily weigh-ins |
| `bp_logs` | Blood pressure readings |
| `calorie_logs` | Daily calorie breakdown by meal |

All tables have **Row Level Security** — users can only write their own data, but can read each other's for the partner progress view.

---

## Phase recalibration

When Shai hits 80 kg, update his phase in Supabase:

```sql
update public.profiles set current_phase = 2 where email = 'shailen@sukul.us';
```

Or add a phase update button to the dashboard settings (future enhancement).

---

## Extending the app

- **Notifications** — Supabase Edge Functions + cron to send weekly summary emails
- **Partner view** — Progress page could show both users' weight trends side by side
- **Meal logging** — Add a `meal_logs` table to track which meals were actually eaten vs planned
- **Phase auto-advance** — Trigger when weight_logs show sustained target weight reached
