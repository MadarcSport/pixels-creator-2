# Pixels-Creator — Full Fix List
Audit: 2026-12-22 · Site: https://www.pixels-creator.com
Work top to bottom. P0 = before sharing professionally. Check items off as you go.

## P0 — Credibility blockers (do first)
- [ ] /figma: replace the empty project description with real copy (problem → role → outcome, 2–3 lines)
- [ ] /figma: replace placeholder text ("project description...") with real copy
- [ ] Fix or redirect blank route /figma/nexora (deep-link/SPA fallback)
- [ ] Add a styled 404 page with links to Work / Contact
- [ ] Click every project card: each must open a complete page (no dead ends)
- [ ] Verify production caching — /figma content changed between visits during audit; make sure deploys are final and consistent
- [ ] Proofread capitalization everywhere: "UX/UI" (not Ux/Ui), "E-commerce", "Three.js", "résumé" consistent

## P1 — Hero & positioning (first 5 seconds)
- [ ] Decide: solo freelancer or studio? Pick one and say it plainly
- [ ] Hero states: name (Marc Toubia), role, audience, location, availability
  - Example: "I help brands and agencies build interactive React / Three.js experiences." + "Based in France · Available for freelance"
- [ ] One primary CTA above the fold: "Start a project" or "Book a call" (mailto/form/calendar)
- [ ] One secondary CTA: "View work"
- [ ] Keep "Where ideas take shape" as flavour, not as the only headline
- [ ] Reduce hero competition: photos/chip/cube/filmstrip/headline/TURN ON — keep the collage, give the headline air
- [ ] Rename or explain "TURN ON" (what happens when clicked?) or demote it below the main CTA

## P1 — Navigation & structure
- [ ] Rename nav to client language: Work · Services · About · Contact (tools can live inside Work)
- [ ] Add a Services page/section: offers, deliverables, process, timeline, budget guidance ("projects from €X" or typical ranges), FAQ
- [ ] Add a Contact page/section: short enquiry form (name, email, project type, budget, message) + email + response-time promise ("replies within 48h")
- [ ] Add an About section: photo, short bio, years, specialties, languages (FR/EN), availability
- [ ] Decide language strategy: English only, French only, or FR/EN toggle — and state target market
- [ ] Footer: keep email/phone/location/Malt/LinkedIn/GitHub; add legal/company details if applicable

## P1 — Case studies & proof
- [ ] Elevate /ecommerce: move its story (product design, patents, factory sourcing, Amazon FBA/A+) onto the homepage
- [ ] Turn best 3 projects into case studies: 1) E-commerce/product, 2) one Three.js build, 3) one Figma/UX project
  - Each: client/context (anonymized if needed), date, your role, challenge, process, stack, screenshots/video, live link, measurable outcome
- [ ] /threejs: add problem → process → result framing + live-demo/GitHub links per experiment (incl. Quantum Pulse)
- [ ] /my-stack: add "used in" project links + years/depth per core skill (a tool list alone proves nothing)
- [ ] Add testimonials (2–3 short quotes with name/role) or Malt rating/reviews screenshot/link
- [ ] Add client logos where permitted
- [ ] Evidence for strongest claims: patent numbers/links, Amazon product links/results, factory-sourcing examples
- [ ] Add metrics where honest: traffic, conversion, sales, performance gains, delivery time

## P2 — Copywriting
- [ ] Rewrite feature/tool-led copy into outcome-led copy (audience, deliverable, timeframe, result)
- [ ] Every section answers: who is this for, what do they get, why you, what next?
- [ ] Shorten mobile project summaries; detail behind "Read more"
- [ ] Consistent voice: confident, specific, no generic claims ("passionate", "cutting-edge") without proof

## P2 — SEO & sharing
- [ ] Homepage: one descriptive H1 with role/services/location keywords
  - Example title: "Marc Toubia — React & Three.js Developer in France | Pixels Creator"
- [ ] Unique meta description per page
- [ ] Open Graph / Twitter cards (title, description, image) so links share beautifully
- [ ] Descriptive alt text on images
- [ ] Project-level pages with indexable case-study text (not only canvas/visuals)
- [ ] Check titles: home "Pixels Creator Lab" → more client/search-focused

## P2 — Performance & accessibility
- [ ] Compress/resize hero media; lazy-load below-the-fold video and WebGL canvases
- [ ] Poster images + non-WebGL fallback for 3D scenes
- [ ] prefers-reduced-motion support
- [ ] Keyboard focus states; text alternatives for canvas demos
- [ ] Test on a mid-range phone: load time, scroll smoothness, battery/heat with multiple canvases
- [ ] Measure Core Web Vitals (LCP/CLS/INP) and fix the worst offender first

## P3 — Conversion extras (after the above)
- [ ] Availability badge ("Available Jan 2027" / "Booking Q1") kept current
- [ ] Starting-price or package anchors on Services
- [ ] Calendar booking link (Cal.com/Calendly) for intro calls
- [ ] One lead magnet or newsletter only if you'll actually maintain it — otherwise skip
- [ ] Analytics: track CTA clicks and form submissions; review monthly

## Quick wins (under an hour, do anytime)
- [ ] Fix "Ux / Ui" → "UX/UI", "Ecommerce" → "E-commerce", "Threejs" → "Three.js" in nav/headings
- [ ] Add "Start a project" button in header (mailto link is enough to start)
- [ ] Move email + Malt link above the fold / into hero area
- [ ] Add availability line under headline
