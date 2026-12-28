# Mohamed Hatem — portfolio

The whole portfolio page as a Next.js project (App Router, TypeScript,
Tailwind CSS 4): header, hero, about, tech stack, projects, contact (with a
Lottie animation), footer, a back-to-top button, and a quick contact bar on
phones.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

For a production build: `npm run build`, then `npm start`.

## Files

- `app/page.tsx` — puts the sections together, in page order.
- `app/layout.tsx` — page title and description, fonts (Outfit, Geist Mono,
  bundled from npm so nothing is fetched from Google).
- `app/globals.css` — Tailwind, the fonts, the page background, smooth
  scrolling (instant for visitors who ask for less motion).
- `components/Header.tsx` — photo, name, section links, profile links.
- `components/Hero.tsx` — the big title, the mint card, "what I work with",
  the spinning stamp.
- `components/About.tsx` — experience, why full stack, education, the numbers
  from the fleet platform.
- `components/Skills.tsx` — the tech stack, each technology with its logo.
- `components/Projects.tsx` — the 8 full stack projects, each tech pill with
  its logo.
- `components/Contact.tsx` — the animation, the contact cards (Gmail,
  WhatsApp, LinkedIn, GitHub, location) and the form.
- `components/Footer.tsx` — name and role, section links, profile links.
- `components/BackToTop.tsx` — the arrow that appears after scrolling down.
- `components/MobileBar.tsx` — WhatsApp and Email buttons at the bottom of
  the screen on phones.
- `public/avatar.webp` — your photo in the header.
- `public/projects/*.webp` — a real screenshot of each live app, cropped to
  16:10 from the top left.
- `public/lottie/contact.json` — the contact animation.

## Things to fill in

- **Your CV:** put the PDF in `public/` and set `CV_HREF` in
  `components/Hero.tsx` and `components/Contact.tsx` (for example
  `"/Mohamed-Hatem-CV.pdf"`).
- **"Why full stack?"** in `components/About.tsx` is still a placeholder in
  brackets: write it in your own words.
- **The contact form:** it sends JSON `{ name, email, subject, message }` with
  a POST to your own API. Create `.env.local` with

  ```
  NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-api.example.com/contact
  ```

  and restart. Until it is set, the form tells the visitor it isn't connected
  yet and shows your email. Your API needs to allow this site's origin (CORS).

## The animation

The contact animation plays with LottieFiles' own React player,
`@lottiefiles/dotlottie-react`. It loads only when the contact section is
about to scroll into view, and shows one still frame to visitors who ask for
less motion.

To use an animation from lottiefiles.com instead: download it as
"Lottie JSON" (or ".lottie"), put it in `public/lottie/`, and change
`ANIMATION_SRC` in `components/Contact.tsx`. `STILL_AT` picks the still frame
(0 to 1 along the animation).

The player downloads its renderer (a WebAssembly file) from the jsDelivr CDN
the first time it runs. To serve it yourself, copy
`node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm` into
`public/` and call `setWasmUrl("/dotlottie-player.wasm")` (exported by
`@lottiefiles/dotlottie-react`) before the player loads.
