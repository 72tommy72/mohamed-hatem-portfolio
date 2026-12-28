# Content changelog

Design is his and is not touched. Only content and data change, recorded here so the
site can be explained later.

## 28 December 2026

**Projects section**
- Rebuilt around the eight real full-stack projects: Glow, STUDIO, Academy, Paprika,
  MedRecords, SaaS Billing, Wasl, Anemia Check.
- Every `Live demo` button points at a running URL that was opened and checked
  (all eight answered 200 with their own page). A card with no live URL would show
  Code only.
- The four API-only cards were removed. Anything that is not full-stack is left to the
  "More on GitHub" link.
- Project images are real screenshots of the running sites, cropped 16:10 from the top,
  not the old placeholder screens. The four API placeholder images are gone with their
  cards.
- Tech pills gained React, Tailwind, Vite, TypeORM and JWT so no card shows a bracket
  placeholder.

**Skills**
- Stripe removed from DevOps & Cloud.
- Paymob added to the toolbox strip, first after Redis: it is the gateway the Egyptian
  projects actually use, and Stripe does not onboard from Egypt.
- Railway moved up from the strip into DevOps & Cloud, so all three cards hold six items.
- Cloudinary stays in DevOps & Cloud.

**Header**
- The name under the avatar read `Hatem (Dev)`. It now reads `Hatem`.
- A `cv ↓` link sits after whatsapp in the profile row, styled like the others. It
  points at the same `CV_HREF` placeholder as the hero button (`#`) until the CV PDF
  is added to `public/`.
- The hero's "what I work with" row gained the same CV entry after WhatsApp
  (`CV ▸`), on the same `CV_HREF` placeholder.

**Contact**
- The LinkedIn row showed the raw handle `in/mohamed-hatem-661383346`. It now reads
  `Mohamed Hatem`; the link itself is unchanged.

**Project images, second pass**
- Replaced the sign-in and landing captures with screens from inside the apps, at 1440 wide
  and cropped 16:10 from the top left: Glow's shop grid, STUDIO's "Shop All" catalogue,
  Paprika's branch menu with dish cards, and MedRecords' clinical workspace with today's
  appointments (entered through /sign-in, "As doctor").
- Academy keeps its course-catalogue screenshot, as he asked.
- SaaS Billing, Wasl and Anemia Check keep their current captures: their deployed builds do
  not complete a sign-in or sign-up from the browser yet (SaaS is a stale bundle that drops
  the session cookie; Wasl and Anemia fail the same way silently). Recapture after those
  deploys are fixed.

**More on GitHub**
- The `FoodOrderingApp` link pointed at a repo that does not exist. It now points at
  `72tommy72/food-ordering`.

**Stack**
- CRM and Project Management are to be built with Next.js rather than plain React, so the
  portfolio shows both frameworks rather than React everywhere.
