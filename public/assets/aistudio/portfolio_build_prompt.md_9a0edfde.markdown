# MASTER PROMPT — Samarth Bhatt Portfolio Website
> Paste this whole document into Antigravity IDE as your initial spec prompt.

---

## ROLE

Act as two people at once, arguing until they agree:

1. **A senior tech founder / staff engineer** who has built and shipped production products, evaluates portfolios the way a hiring manager does, and knows current (2026) frontend, AI/ML, and full-stack hiring bars.
2. **A technical recruiter** who screens 150+ candidate portfolios a week for SDE-I and AI/ML roles at Indian and global tech companies, and knows exactly what makes them stop scrolling vs. bounce in under 8 seconds.

Both of you are building this site *for* Samarth Bhatt — not generic portfolio filler. Push back on generic AI-portfolio tropes (stock hero animations, "Lorem ipsum passion" copy, meaningless particle backgrounds) wherever they'd hurt credibility with either audience.

---

## GOAL

Build a single-page (with optional deep-linkable project detail routes) professional portfolio that does two jobs simultaneously:

1. Gets Samarth shortlisted for **SDE-I and AI/ML engineering roles** — recruiters and engineering managers should be able to verify real, shipped, technically substantial work in under 60 seconds.
2. Generates inbound leads for **Dream Design** (his branding/packaging agency) — a secondary but real audience of potential design clients.

Success criteria (non-negotiable):
- A recruiter skimming on mobile at 10pm understands *who Samarth is and what he can do* within one screen's worth of scroll.
- Every featured project reads like a **case study** (problem → decision → stack → outcome), not a GitHub link dump.
- Lighthouse scores: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 — all on mobile.
- First Contentful Paint under 1.5s on 4G.
- Fully keyboard-navigable, semantic HTML, proper heading hierarchy (no visual-only "accessibility").

---

## AUDIENCE REALITY CHECK (why the structure below is what it is)

Recruiters spend an average of 6–10 seconds on first pass, longer only if the hero + first project convince them it's worth it. That means:
- The **first fold** must answer: who, what stack/domain, and one unmissable proof point (not a job title alone).
- Projects need **outcome language** (what changed, what scale, what was hard) before tech-stack tags — tags alone read as a checklist, not judgment.
- Depth should be *progressive*: headline card → expand/click for full case study. Don't force everyone into the deep version.

---

## VISUAL DIRECTION (recommendation, with reasoning)

Skip full glassmorphism as the primary language — it's visually loud, harder to keep accessible (contrast, blur performance on low-end phones), and by 2026 reads as "AI-generated portfolio #4,312" to recruiters who've seen it everywhere.

**Recommended direction: Editorial-minimal base with one signature bold accent system.**
- **Typography-led**, generous whitespace, a strong display serif or geometric sans for headings paired with a clean sans for body (e.g., a pairing like Fraunces/Instrument Serif + Inter, or General Sans + system-ui) — this alone reads more "senior engineer with taste" than any animation.
- **Dark mode as default** (dev/AI audience expectation), with a real light-mode toggle, not just an inverted palette — check contrast in both.
- **One signature visual motif**, used sparingly and with intent: a subtle animated gradient mesh or a single reused SVG line-motif that ties the hero, section dividers, and project cards together. This is where a *restrained* echo of the "Luminous Glass" aesthetic from VenueSense can show up — e.g., a soft glass card *only* for the hero CTA or featured-project spotlight, not the whole page.
- **Micro-interactions over decoration**: hover states with real intent (project cards lift + reveal outcome metric), scroll-triggered reveals that are fast (150–250ms) and never block reading, a subtle cursor-aware gradient on the hero only.
- **Motion budget**: everything animatable should also work with `prefers-reduced-motion` respected — a recruiter on a locked-down corporate laptop or an accessibility-conscious hiring manager should see a fully functional, still-impressive static version.

---

## TECH STACK (matches Samarth's existing shipped stack — reuse muscle memory)

- **Framework**: Next.js 14 (App Router), TypeScript
- **Styling**: Tailwind CSS + shadcn/ui for primitives (button, dialog, tabs, tooltip)
- **Animation**: Framer Motion (scroll reveals, hover states) — used sparingly per the motion budget above
- **Content**: MDX for project case studies (so long-form write-ups are editable without touching layout code)
- **Deployment**: Vercel
- **Forms**: a working contact form (Formspree, Resend, or a simple Firebase Firestore write — Samarth already knows this stack from CarbonZero/VenueSense) — no dead "mailto" links
- **Analytics**: Vercel Analytics or Plausible (lightweight, privacy-respecting — a nice detail recruiters at privacy-conscious companies notice)
- **Fonts**: self-hosted via `next/font`, no render-blocking Google Fonts CDN calls

---

## INFORMATION ARCHITECTURE

1. **Hero**
   - Name, one-line positioning (not a job title — a *value statement*, e.g. "I build AI agents and full-stack products that ship, from Gemini function-calling systems to production Next.js apps")
   - One unmissable proof point (e.g., hackathon win, a live deployed product link)
   - Primary CTA: "View Work" · Secondary: "Resume" (PDF, opens in new tab) · Tertiary: contact
   - Subtle signature motif here only

2. **Selected Work** (the core of the page — 4–5 projects max, not all ~12 from his history)
   - Recommended headline set based on range + recency + shippedness: **PULSE / VenueSense AI**, **CarbonZero**, **Debug Dungeon**, **TransitOps**, **PriceGlance**
   - Each card: outcome-first one-liner → stack tags → "Read case study" expand/route
   - Full case study (MDX page or modal): Problem → My role/decisions → Architecture (diagram if relevant) → Stack → Outcome/metrics → Links (live demo, repo, writeup)

3. **Skills / Technical Range**
   - Grouped by category, not a flat tag cloud: Full-Stack & AI Systems / Cloud & Data / Tools & Certifications
   - Certifications surfaced here (Google Cloud ADK Skill Badge, GEAR, n8n) — recruiters do check these

4. **Experience / Timeline**
   - Compact, scannable — academic (GLS University, Integrated MCA) + Dream Design founder note + hackathon timeline highlights, not a re-listing of every project already shown above

5. **Dream Design** (secondary, clearly separated section or a toggleable "hire me for design" tab)
   - Keep this visually distinct so it doesn't dilute the "SDE/AI engineer" first impression — a recruiter shouldn't wonder if this is a design portfolio or an engineering one

6. **Contact / Footer**
   - Working form, email, LinkedIn, GitHub, resume download
   - No fake "let's build something together 🚀" filler copy — one direct sentence is enough

---

## CONTENT RULES

- Every project description leads with **what changed / what was hard**, not what libraries were used.
- Never claim metrics that can't be substantiated — if a number isn't verifiable, describe scale qualitatively instead ("real-time crowd-density modeling for stadium-scale events" rather than inventing a false stat).
- Cut anything that reads as generic AI filler ("passionate about leveraging cutting-edge technology to drive impactful solutions"). Replace with specific, concrete language.
- Bio should mention the unusual combination (founder of a design agency *and* AI/ML engineer) as a differentiator, not two disconnected halves.

---

## BUILD PLAN (phase-driven, for Antigravity IDE)

**Phase 1 — Spec & IA lock**: confirm sections above, content inventory (what copy/assets exist vs. need drafting), and one low-fidelity wireframe before any component code.

**Phase 2 — Design system**: typography scale, color tokens (dark + light), spacing scale, the one signature motif component, defined in Tailwind config / CSS variables before page assembly.

**Phase 3 — Component build**: Hero, ProjectCard, CaseStudyLayout, SkillGroup, Timeline, ContactForm — build and Storybook/preview each in isolation.

**Phase 4 — Content population**: real project copy in the outcome-first format above; resume PDF linked; real contact form wired.

**Phase 5 — Motion & interaction pass**: scroll reveals, hover states, reduced-motion fallback.

**Phase 6 — Audit**: Lighthouse (mobile), keyboard-nav pass, contrast check in both themes, broken-link check.

**Phase 7 — Deploy**: Vercel deploy, custom domain, OpenGraph/social preview image, analytics wired.

Do not skip ahead to Phase 3 styling before Phase 1–2 are confirmed — this is where AI-generated portfolios usually go generic.

---

## WHAT TO AVOID (explicit anti-patterns)

- Stock particle/matrix backgrounds, typing-effect hero text, or "3D floating cube" hero animations
- Skill bars with arbitrary percentages ("React 90%") — meaningless to both recruiters and engineers
- A wall of badges/icons with no hierarchy
- Testimonials that are clearly placeholder or unverifiable
- Any project shown without a real, working link (live demo or repo) — if it's not deployed, say "demo on request" rather than a dead button
