# Southwest Body & Towing — Production Website

Website for **Southwest Body & Towing, Inc.** — Artesia, New Mexico.

## Business Info

| Field | Value |
|---|---|
| Phone | (575) 748-3223 |
| Email | southwest1523@hotmail.com |
| Artesia | 1523 S 1st St, Artesia, NM 88210 |
| Carlsbad | 4089 Seven Rivers Hwy, Carlsbad, NM 88220 |
| Hours | Mon–Fri 8am–5pm · Sat 9am–3pm |
| Emergency Towing | 24/7 |
| DOT# | 607999 |
| In Business | 31+ years (est. 1995) |
| BBB Accredited | Since 2020 |

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 3
- React Router 7 (client-side routing for `/admin`)
- Supabase (leads table + Auth for staff login)
- Hosted at: [southwest1523.com](https://southwest1523.com)

## Development

```bash
npm install
cp .env.example .env.local   # fill in VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
npm run dev        # Start dev server at localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

`.env.local` is gitignored — get the Supabase project URL/anon key from the Supabase dashboard for project "sw".

## Project Structure

```
src/
├── config/
│   └── business.js     # All business data (phone, address, hours, etc.)
├── lib/
│   └── supabase.js     # Supabase client (uses publishable/anon key only)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   ├── About.jsx
│   ├── Contact.jsx      # renders LeadForm
│   ├── LeadForm.jsx     # lead-capture form -> writes to `leads` table
│   ├── Footer.jsx
│   └── ProtectedRoute.jsx  # guards /admin/leads behind Supabase Auth session
├── pages/
│   ├── Home.jsx         # public marketing site (route: /)
│   ├── AdminLogin.jsx   # staff login (route: /admin)
│   └── AdminLeads.jsx   # leads dashboard (route: /admin/leads, protected)
├── App.jsx              # route definitions
├── main.jsx
└── index.css
public/
├── robots.txt
├── sitemap.xml
└── favicon.svg
```

## Admin / Leads Dashboard

- `/admin` — staff login (Supabase Auth email/password).
- `/admin/leads` — protected dashboard listing lead-capture form submissions, newest first.
- To create a staff login, add a user in the Supabase dashboard under Authentication → Users (no self-signup is wired up).

## To update business info

Edit `src/config/business.js` — all phone numbers, hours, addresses, and stats pull from this single file.
