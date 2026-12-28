# AEVORA Technologies — Full-Stack Next.js, TypeScript & MongoDB Platform

A modern, logo-matched **Obsidian Black (`#050507`) & Crimson Red (`#FF062B`)** full-stack web platform for **AEVORA Technologies** — the software, cloud & AI subdivision of **Ananta Infratech Solutions**.

## Tech Stack
- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **MongoDB** via **Mongoose** (with automatic local JSON store fallback `data/db.json` when `MONGODB_URI` is not configured)
- **Next.js Route Handlers API** (`/api/content`, `/api/enquiries`)
- **Zod** validation & **Lucide Icons**

## Pages
| Route | Description |
| --- | --- |
| `/` | Home (Hero, Marquee, Stats, About, 8 Featured Services, Work, Testimonials, CTA) |
| `/about` | About AEVORA & Ananta Infratech Solutions Heritage |
| `/services` | **24+ IT & Software Services** with live search & category filter tabs |
| `/work` | Case Studies & Portfolio with category filter |
| `/industries` | 8 Core Industries Served |
| `/careers` | Open Roles & Culture |
| `/blog` | Engineering Insights & Field Notes |
| `/contact` | Enquiry form (persisted to MongoDB / API) + FAQ |
| `/admin` | **Full CMS Admin Panel** — Edit Hero, Brand, Stats, About, all 24+ Services, Projects & view Enquiries with **Live Preview** |

## Running Locally
```bash
npm install
npm run dev
# Opens at http://localhost:3000
```

## Connecting MongoDB
Copy `.env.example` to `.env.local` and set your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/aevora?retryWrites=true&w=majority
```
Without `MONGODB_URI`, the app automatically persists all Admin CMS edits and Contact enquiries to `data/db.json` so everything works immediately out of the box.
