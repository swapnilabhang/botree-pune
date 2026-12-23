# Botree - Next.js

## Chalvaycha kasa
1. Juna `images` folder `public/images/` madhe copy kara (logo.png, home/, work/, all_work/ ...).
2. `npm install`
3. `npm run dev`  ->  http://localhost:3000

## Under construction on/off
`next.config.mjs` madhe `UNDER_CONSTRUCTION = true` asel tar home sodun sagli pages
`/under-construction` var jatat. Purn site dakhvaychi asel tar `false` kara (server restart kara).

## Structure
- `src/app/<page>/page.jsx` - pratyek page cha design (JSX)
- `src/components/` - Navbar, Footer, Scripts
- `src/scripts/` - juna JavaScript, `init()` functions mhanun (useEffect madhun chalto)
- `public/css/` - juni CSS, badal nahi
