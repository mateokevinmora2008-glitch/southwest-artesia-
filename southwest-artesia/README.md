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
- Hosted at: [southwest1523.com](https://southwest1523.com)

## Development

```bash
npm install
npm run dev        # Start dev server at localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

## Project Structure

```
src/
├── config/
│   └── business.js     # All business data (phone, address, hours, etc.)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
public/
├── robots.txt
├── sitemap.xml
└── favicon.svg
```

## To update business info

Edit `src/config/business.js` — all phone numbers, hours, addresses, and stats pull from this single file.
