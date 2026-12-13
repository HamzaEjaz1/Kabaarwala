# Kabaarwala.online

Animated marketing site for Pakistan's online kabaria — digital weighing, fixed rates, free doorstep pickup.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

## Before launch

1. Set business details in `src/config/site.js` (URL, address, social proof stats).
2. Update daily rates in `src/data/rates.js`.
3. WhatsApp: `src/data/rates.js` — all CTAs use `src/utils/whatsapp.js` for tracked messages.
4. After deploy, submit `https://kabaarwala.online/sitemap.xml` in Google Search Console.

## Performance

- Heavy **Three.js** scene loads only in the hero (`React.lazy`).
- Below-fold sections (rates, booking, business, reviews) are code-split.
- Fonts load asynchronously; main JS shell is ~13 KB gzip (3D chunk loads on demand).

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion