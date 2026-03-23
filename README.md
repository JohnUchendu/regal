# REGAL — Next.js Fashion Website

A high-end fashion brand website built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, brand statement, collections preview, lookbook preview, about snippet, press, bespoke CTA |
| `/collections` | Full archive grid — all 8 collections across 4 seasons |
| `/lookbook` | SS 2025 campaign — hero look + 12-look editorial grid |
| `/about` | Brand story, values, milestone timeline |
| `/press` | Press features, media kit request |
| `/contact` | Enquiry form with type selector, studio details |

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## Customisation Checklist

### Branding
- [ ] Replace all placeholder `bg-gradient-*` divs with real campaign photography using Next.js `<Image>` component
- [ ] Add `/public/og-image.jpg` (1200×630px) for social sharing previews
- [ ] Add `/public/favicon.ico` and `/public/apple-touch-icon.png`

### Content
- [ ] Update studio address if different from Victoria Island
- [ ] Update contact emails in `ContactForm.tsx` and `Footer.tsx`
- [ ] Update collection names, piece counts, and seasons to match actuals
- [ ] Update press features in `app/press/page.tsx`
- [ ] Update lookbook look titles in `app/lookbook/page.tsx`

### SEO
- [ ] Update `BASE_URL` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` to your actual domain
- [ ] Add Google Search Console verification code in `app/layout.tsx` (see commented line)
- [ ] Replace `/og-image.jpg` with an actual brand image

### Contact Form
The form in `components/ContactForm.tsx` currently simulates a send. Wire it to a real backend:

**Option A — Resend (recommended)**
```bash
npm install resend
```
Then create `app/api/contact/route.ts` and POST to it from the form.

**Option B — Formspree**
Change the form `action` to your Formspree endpoint.

### Deployment (Vercel — recommended)
```bash
npm install -g vercel
vercel
```

---

## Tech Stack

- **Next.js 14** — App Router, Server Components, file-based routing
- **TypeScript** — full type safety
- **Tailwind CSS** — utility-first styling
- **Google Fonts** — Cormorant Garamond, Tenor Sans, Raleway
- **SEO** — metadata API, OpenGraph, Twitter cards, JSON-LD schema, sitemap, robots.txt

---

## Project Structure

```
regal/
├── app/
│   ├── layout.tsx          # Root layout, SEO metadata, JSON-LD
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles, animations, custom cursor
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   ├── robots.ts           # Auto-generated robots.txt
│   ├── collections/
│   │   └── page.tsx
│   ├── lookbook/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── press/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── components/
│   ├── Navbar.tsx          # Fixed nav, active links, mobile menu
│   ├── Footer.tsx
│   ├── CustomCursor.tsx    # Oxblood cursor with lag ring
│   ├── Ticker.tsx          # Animated brand marquee
│   ├── SectionLabel.tsx    # Reusable section label
│   ├── CollectionCard.tsx  # Reusable collection card
│   └── ContactForm.tsx     # Client form with success state
├── public/                 # Add og-image.jpg, favicon here
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```
