# PRE-DEV PACKAGE — Samarth Bhatt Portfolio
> Everything to paste into Antigravity IDE alongside the master prompt, before Phase 3 (component build).

---

## 1. CONFIRMED SITEMAP / ROUTES

```
/                     → home (hero, work index, skills, timeline, dream-design, contact)
/work/venuesense-ai   → case study
/work/carbonzero      → case study
/work/debug-dungeon   → case study
/work/transitops      → case study
/work/priceglance     → case study
/resume.pdf           → static asset, opens new tab
```

---

## 2. DESIGN TOKENS

### Color — dark mode (default)
| Token | Hex | Use |
|---|---|---|
| `--bg-base` | `#0B0B0C` | page background |
| `--bg-surface` | `#141416` | cards, elevated panels |
| `--bg-surface-2` | `#1C1C1F` | nested/hover surface |
| `--border` | `#2A2A2E` | hairline borders |
| `--border-strong` | `#3D3D42` | hover borders |
| `--text-primary` | `#F2F1ED` | headings, primary copy |
| `--text-secondary` | `#A8A7A2` | supporting copy |
| `--text-muted` | `#6E6D68` | captions, meta |
| `--accent` | `#5B8DEF` | links, focus rings, primary CTA — "Signal Blue" |
| `--accent-soft` | `#1B2A47` | accent tint background (badges, tags) |
| `--motif-glass` | `rgba(91,141,239,0.08)` bg + `rgba(255,255,255,0.06)` border + 20px blur | hero/spotlight card only |

### Color — light mode
| Token | Hex |
|---|---|
| `--bg-base` | `#FAFAF8` |
| `--bg-surface` | `#FFFFFF` |
| `--border` | `#E5E4DF` |
| `--text-primary` | `#17171A` |
| `--text-secondary` | `#57564F` |
| `--accent` | `#3868C7` (darkened for AA contrast on white) |

Run both palettes through a contrast checker before build — target AA minimum (4.5:1 body text, 3:1 large text).

### Typography
- Display/headings: **Fraunces** (variable, use optical size + soft weight ~500–600) — fallback `Georgia, serif`
- Body/UI: **Inter** — fallback `system-ui, sans-serif`
- Scale (rem, 16px base): `12` caption / `14` small / `16` body / `18` body-lg / `24` h4 / `32` h3 / `44` h2 / `64` h1 (hero)
- Line height: `1.7` body, `1.15` headings
- Weights used: 400, 500, 600 only — never below 400 or above 600 for restraint

### Spacing scale
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128` (px) — map to Tailwind spacing config directly

### Breakpoints
`sm 480 · md 768 · lg 1024 · xl 1280` — build mobile-first, test at 375px first

### Motion
- Duration: `150ms` micro (hover), `250ms` reveal (scroll-in), `400ms` page transition
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) for reveals
- Respect `prefers-reduced-motion: reduce` — disable transform/opacity reveals, keep instant

### Corner radius
`6px` controls/buttons · `12px` cards · `20px` hero spotlight card (glass motif only)

---

## 3. CONTENT DRAFT

### 3.1 Hero
**Positioning line (pick one, A/B in build):**
- A: "I build AI agents and full-stack products that ship — from Gemini function-calling systems to production Next.js apps."
- B: "Full-stack + AI/ML engineer. I turn ambiguous problems into deployed, working software — fast."

**Proof line under it:** "Built a GenAI stadium-operations platform for a national hackathon, shipped five production-grade apps in the last two semesters, and run a design studio on the side."

**CTAs:** `View work` (primary, scrolls to work) · `Resume` (opens PDF) · `Get in touch` (scrolls to contact)

### 3.2 Bio (About, ~60–80 words)
> "I'm a final-year Integrated MCA student and full-stack/AI engineer based in Ahmedabad, building products at the intersection of AI agents, cloud architecture, and clean UX. Alongside my degree, I run Dream Design, an independent branding and packaging studio — which is probably why I care as much about how a product feels as how it's architected. Current focus: Gemini-powered agent systems, Next.js, and shipping things that actually work under real constraints."

### 3.3 Selected Work — headline cards + case study drafts

**Card 1 — VenueSense AI (PULSE)**
- One-liner: *"A GenAI operations platform for stadium-scale events — crowd density modeling and real-time ops, built for a national hackathon and reframed as a Commonwealth Games 2030 capstone."*
- Stack tags: Gemini 2.5 Flash · Next.js 14 · Firebase · Tailwind/shadcn · Vercel
- Case study outline:
  - **Problem**: Large-venue operators need real-time visibility into crowd safety and ops during high-density events; most tooling is reactive, not predictive.
  - **My role/decisions**: Designed the "Luminous Glass" UI system; implemented RBAC via Next.js middleware; built ticket-gated fan signup on Firebase Auth; brought in the Fruin Level-of-Service model for crowd density scoring rather than a naive headcount threshold.
  - **Architecture**: Next.js 14 app router, Firebase for auth/data, Gemini 2.5 Flash for the operational-assistant layer, Vitest suite for critical logic.
  - **Outcome**: Built for PromptWars Virtual 2026 (Challenge 4); reframed as a GLS University capstone tied to India hosting the 2030 Commonwealth Games.
  - **Links**: live demo / repo / writeup — *(fill in before launch)*

**Card 2 — CarbonZero**
- One-liner: *"A rule-based carbon calculator evolved into a real function-calling AI agent — with a UI that shows its reasoning live, not just its answers."*
- Stack tags: Gemini function calling · Firebase/Firestore · React
- Case study outline:
  - **Problem**: Static carbon calculators don't adapt to conversational input or explain their reasoning.
  - **My role/decisions**: Rebuilt the core as an agent loop (`agentLoop.js`) with defined tool schemas, added a live tool-call status UI so users can see the agent's reasoning step by step, moved persistence to Firestore.
  - **Outcome**: Submitted to Gen AI Academy APAC "Meet the Builders" and the Kaggle Vibecoding Agents Capstone.
  - **Links**: *(fill in)*

**Card 3 — Debug Dungeon**
- One-liner: *"A gamified debugging platform — then I audited my own code and found (and fixed) a security hole a real attacker could have used."*
- Stack tags: MERN · React 19 · Socket.io · JWT
- Case study outline:
  - **Problem**: Learning to debug is dry; wanted a platform that made it competitive and social.
  - **My role/decisions**: Built full MERN stack with real-time features (Socket.io), XP/leveling/badge economy.
  - **The interesting part (lead with this)**: Ran a full security audit afterward and found real issues — a bcrypt re-hash bug on profile update, a CORS misconfiguration, an exploitable medal economy, and non-atomic stat updates — then fixed all four. This is your strongest "I find and fix my own mistakes" story; feature it prominently, not as a footnote.
  - **Links**: *(fill in)*

**Card 4 — TransitOps**
- One-liner: *"Fleet operations for transport hackathons — atomic trip-lifecycle handling so two dispatchers can never double-book the same vehicle."*
- Stack tags: React 19 · Vite · Firebase
- Case study outline:
  - **Problem**: Fleet/trip state needs to be consistent under concurrent writes.
  - **My role/decisions**: Used Firestore atomic transactions for trip lifecycle management instead of naive read-then-write; built the whole thing from a full 8-phase spec pack in Antigravity — good story about your own build process, not just the output.
  - **Links**: *(fill in)*

**Card 5 — PriceGlance**
- One-liner: *"A system-level Android overlay that shows you food-delivery prices across Swiggy, Zomato, Blinkit, and Zepto without opening four apps."*
- Stack tags: Kotlin · Node.js/Fastify · Playwright · Redis · BullMQ
- Case study outline:
  - **Problem**: Comparing delivery prices across apps means manually opening each one.
  - **My role/decisions**: Native Android overlay in Kotlin, Fastify backend, Playwright-based scraping with a BullMQ cache warmer so results are fast, not live-scraped on every request.
  - **Links**: *(fill in)*

### 3.4 Skills (grouped, not a tag cloud)
- **Full-stack & AI systems**: Next.js, React, TypeScript, Node.js, Gemini function-calling agents, Firebase/Firestore
- **Cloud & data**: Google Cloud (Vertex AI, ADK), Kafka, PySpark, MongoDB, Redis
- **Tools & certifications**: Google Cloud ADK Skill Badge, GEAR, n8n (LetsUpgrade × NSDC × GDG MAD), Vercel, Antigravity IDE

### 3.5 Timeline (compact)
- Integrated MCA, GLS University — Semester IX, expected graduation April 2027
- Founder, Dream Design — branding & packaging studio (ongoing)
- 2026 — PromptWars Virtual hackathon, Gen AI Academy APAC (two challenges), Kaggle Vibecoding Agents Capstone, PSB Hackathon (IIT Gandhinagar / Bank of Baroda)

### 3.6 Dream Design (separate section, short)
> "I also run Dream Design, an independent branding and packaging studio. If you're here for design work rather than engineering — [see selected design work / get in touch]."
Keep this to one short paragraph + a link out, so it doesn't compete for space with the engineering narrative.

### 3.7 Contact
> "Best way to reach me is email or LinkedIn — I read both." + working form (name, email, message) + direct links.

---

## 4. ASSET CHECKLIST (need before Phase 4 — content population)

- [ ] Final resume PDF (1-page, matches site's project selection — keep them consistent)
- [ ] Live demo links or "demo on request" note for each of the 5 featured projects
- [ ] Repo links (public) for each project, or note if private
- [ ] 1 screenshot or short screen-recording GIF per project (hero image for its case study)
- [ ] Headshot or avatar (optional but recommended for the About section — recruiters trust a real photo)
- [ ] OpenGraph/social preview image, 1200×630
- [ ] Favicon set (32×32, 180×180 apple-touch)
- [ ] LinkedIn + GitHub URLs confirmed current
- [ ] Dream Design portfolio link or 2–3 representative design images
- [ ] Domain name decided (for Vercel custom domain)

---

## 5. WHAT'S STILL A DECISION FOR YOU

1. Confirm the 5 featured projects (swap any for Brokerwise/TrustEcho if you'd rather headline those).
2. Pick hero positioning line A or B above (or merge).
3. Decide whether Dream Design gets a full section or just a footer mention — affects nav structure.
4. Supply the asset checklist items above — the build should not proceed to Phase 4 without them.

Once these four are settled, you're clear to move into Phase 3 (component build) in Antigravity.
