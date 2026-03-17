# 🧑‍💼 Personal Portfolio — Next.js + Supabase

A modern, responsive, production-ready personal portfolio website built with **Next.js 14**, **Tailwind CSS**, and **Supabase**.

---

## ✨ Features

- 🌗 Dark / Light mode toggle
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast & SEO-optimised (Next.js App Router)
- 🎨 Elegant design with Playfair Display + DM Sans fonts
- 📊 Projects grid with search & category filtering
- 📬 Contact form with Supabase storage
- 🔐 Protected admin dashboard (Supabase Auth)
- 🛠 Admin: view messages, add/edit/delete projects
- 🎞 Framer Motion animations throughout

---

## 🗂 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, SEO
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── projects/page.tsx   # Projects with filters
│   ├── services/page.tsx   # Services page
│   ├── contact/page.tsx    # Contact form (→ Supabase)
│   └── admin/
│       ├── page.tsx        # Login
│       ├── dashboard/      # Admin overview
│       ├── messages/       # View contact messages
│       └── projects/       # Add/edit/delete projects
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, Highlights, FeaturedProjects, etc.
│   └── ui/                 # ThemeProvider, ThemeToggle
├── lib/
│   ├── config.ts           # All your content & settings ← EDIT THIS
│   ├── utils.ts            # cn() helper
│   └── supabase/           # client.ts, server.ts
├── types/index.ts          # TypeScript types
├── supabase-setup.sql      # Run in Supabase SQL Editor
└── .env.local.example      # Copy to .env.local
```

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
```

### 3. Set up Supabase

1. Go to [supabase.com](https://supabase.com) → create a new project
2. Open the **SQL Editor** and paste the contents of `supabase-setup.sql`
3. Run the script — it creates tables, RLS policies, and seeds sample projects
4. Create an admin user: **Authentication → Users → Add User**

### 4. Personalise your content

Open `lib/config.ts` and update:

- `siteConfig` — your name, title, tagline, bio, email, location, CV URL, social links
- `skills` — your technical and soft skills
- `services` — services you offer
- `fallbackProjects` — shown while Supabase loads (or when empty)

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Admin Access

- Go to `/admin`
- Sign in with the email/password you created in Supabase Auth
- Dashboard is at `/admin/dashboard`
- Manage messages at `/admin/messages`
- Manage projects at `/admin/projects`

---

## 🌍 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Add these environment variables in the Vercel dashboard:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your service role key |
| `NEXT_PUBLIC_SITE_URL` | Your production URL |

### Netlify

```bash
npm run build
# Deploy the .next folder
```

Add the same environment variables in Netlify's site settings.

---

## 📸 Adding Your Photo

Replace the avatar placeholder in `components/sections/HeroSection.tsx`:

```tsx
// Replace the placeholder div with:
<Image
  src="/images/profile.jpg"
  alt="Your Name"
  fill
  className="object-cover"
  priority
/>
```

Place your photo at `public/images/profile.jpg`.

---

## 🎨 Customising the Theme

Edit CSS variables in `app/globals.css`:

```css
:root {
  --accent: #1a6b4a;       /* Primary colour */
  --surface: #fafaf8;      /* Page background */
  --ink: #1a1a18;          /* Main text */
}

.dark {
  --accent: #3db87a;       /* Dark mode accent */
  --surface: #111210;      /* Dark background */
  --ink: #f0efea;          /* Dark mode text */
}
```

---

## 📦 Adding a CV

Place your CV PDF at `public/cv.pdf`. The download button in the Hero and About page will use it automatically.

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Backend | Supabase (Postgres + Auth) |
| Icons | Lucide React |
| Fonts | Playfair Display + DM Sans |
| Notifications | React Hot Toast |
| Theme | next-themes |
| Deployment | Vercel / Netlify |

---

## 📝 License

MIT — feel free to use and customise for your own portfolio.
