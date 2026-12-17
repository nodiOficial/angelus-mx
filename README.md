# Angelus MX — Digital Boutique Experience (by NODI)

NFC landing for Angelus MX. "Soft Luxury — Magenta Edition".
Stack: React 19 + Vite + Tailwind CSS v4 + Framer Motion + React Router + React Leaflet (JavaScript only).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve the production build
```

## Routes
| Route | Page |
|---|---|
| `/` | Home: logo, editorial portrait + Fashion Orbit, headline, 5 buttons, signature |
| `/sucursales` | Branches: header, interactive OpenStreetMap map, branch cards |

`BrowserRouter` needs an SPA fallback on the host. Included: `public/_redirects` (Netlify) and `vercel.json` (Vercel).
On Apache/Nginx, rewrite every unknown path to `/index.html`.

## Where to edit client data (no component changes needed)
| File | What |
|---|---|
| `src/data/socialLinks.js` | Instagram, Facebook, TikTok URLs, WhatsApp number + initial message, button order/style |
| `src/data/branches.js` | Branches: address, coordinates, hours, phone, WhatsApp, facade photo, map overview |
| `src/data/brand.js` | Logo, portrait, slogan, headline, signature, branches page copy, NODI credit link |
| `src/styles/globals.css` | Colour variables (`:root`), button styles, map skin, animations |

### Unconfigured data (honest by design)
- A social button with `null` link → **dev:** shown with "Enlace pendiente" note · **production:** hidden.
- A branch without `coordinates` → no marker; the map shows a general view of the Toluca – San Mateo Atenco area.
- "Cómo llegar" appears only with `coordinates` or `address`. "Contactar sucursal" only with `whatsapp`.
- Dev builds show dashed "Pendiente" tags listing the missing fields.

## Assets
| File | Status |
|---|---|
| `src/assets/brand/angelus-logo.svg` | Vectorized from the approved design. Replace with the official vector logo when available (keep the file name, update `ratio` in `brand.js`). |
| `src/assets/images/portrait-placeholder.webp` | **Placeholder** cropped from the approved mockup. Replace with a real campaign photo (≥ 1000 px wide, WebP) and set `isPlaceholder: false`. |
| `src/assets/textures/satin-magenta*.webp` | Satin photo supplied by NODI, colour-graded to the brand magenta. |
| `public/favicon.svg`, `public/apple-touch-icon.png` | Magenta sparkle icon. |

## Components
```
src/components/
  SilkBackground.jsx   satin ribbons masked over ivory, CSS breathing + pointer parallax (persists across routes)
  LuxuryCard.jsx       ivory card with spring reveal
  BrandHeader.jsx      logo clip-path reveal + slogan + sparkle
  FashionPortrait.jsx  arch frame, progressive reveal, slow drift
  FashionOrbit.jsx     SVG ellipse split in back/front layers (passes behind and in front of the photo), pathLength draw, glint
  Sparkle.jsx          4-point SVG sparkle with twinkle
  KineticHeadline.jsx  word-by-word reveal, shimmer on «elegancia»
  SocialButton.jsx     capsule buttons (tap 0.97 spring, hover lift, arrow nudge, light sweep)
  CustomIcons.jsx      Instagram / Facebook / TikTok / WhatsApp glyphs + map pin
  Signature.jsx        hand-drawn stroke + "Con amor, Angelus."
  NodiFooter.jsx       POWERED BY NODI
  PageTransition.jsx   route transition (fade + horizontal glide + scale)
  BranchMap.jsx        React Leaflet map, custom pins/popups, fly-to (lazy loaded)
  BranchCard.jsx       branch info + actions
```

## Motion & accessibility
- Only `transform` / `opacity` loop animations. Framer Motion loaded through `LazyMotion` (smaller bundle).
- `prefers-reduced-motion` respected (Framer `MotionConfig reducedMotion="user"` + CSS media query).
- Buttons are interactive from the first frame; the full intro finishes in ~2.5 s, with no loading screen.
- Semantic landmarks, visible focus rings, alt texts, external links with `rel="noopener noreferrer"`.

## Map
OpenStreetMap standard tiles (free, attribution visible). For high traffic, the OSM tile usage policy asks to use a
dedicated tile provider: change the `url` in `BranchMap.jsx`.
