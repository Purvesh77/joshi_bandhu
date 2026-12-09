# Joshi Bandhu Gems & Jewellery: website

Static site built with [Astro](https://astro.build). Domain: **joshibandhugemsandjewellery.in**

## Run locally
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # serve the built dist/
```

## Structure
| Path | What |
|---|---|
| `src/data/site.ts` | Business facts: address, phones, WhatsApp, email, hours. **Edit here first.** |
| `src/data/collections.ts` | The 4 collections, their copy and gallery images |
| `src/pages/` | Home, About (Our Story), Collections (+ 4 detail pages), Gemmology, Jewel Spa, Visit, 404 |
| `src/components/` | Header, Footer, Monogram, Est. 1951 Seal, pearl Ornament, WhatsApp button |
| `src/styles/global.css` | Design system: ivory / ink / antique gold / emerald, Cormorant + Jost + Tiro Devanagari |
| `src/assets/img/` | Cropped, cleaned images (Astro converts them to responsive WebP at build) |
| `assets/raw/` | Original Facebook downloads + `CATALOGUE.md` (not deployed) |

## Deploy to Hostinger
1. `npm run build`
2. hPanel → Websites → File Manager (or FTP) → upload the **contents** of `dist/` into `public_html/`
3. Enable free SSL and force HTTPS in hPanel.

Domain-only plan? Deploy `dist/` free on Netlify, Vercel or Cloudflare Pages and point the Hostinger DNS records there.

## Before launch (TODO)
- [ ] **Store hours**: set `hours` in `src/data/site.ts` (the site currently asks visitors to call)
- [ ] **Official logo**: replace `src/components/Monogram.astro` with the vector JB + peacock-feather logo
- [ ] **About photo 3**: replace `showroom-vinit.jpg` with a photo of Vinit examining gemstones (see `src/pages/about.astro`)
- [ ] **High-res photos**: the Facebook copies are 300–1080px; originals or a short shoot will sharpen every page
- [ ] **Founder portrait**: a scan of the original print of Shri Rambhau Joshi
- [ ] Confirm the people in `showroom-vinit.jpg` and `vijaykumar-honour.jpg` are happy to appear
- [ ] Add the website link to the Google Business Profile, Facebook page and Justdial
