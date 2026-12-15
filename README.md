# Pixel Gallery Portfolio — Next.js + GSAP

A production-ready, spacious developer portfolio blending Swiss editorial minimalism, GSAP motion choreography, bespoke crisp-edge pixel art accents, and live server-cached GitHub & LeetCode telemetry.

## Highlights

- **Pixel Sprite Walk + GSAP Curtain Preloader**: Custom 12×12 pixel mascot trots across a `00→100%` progress hairline with telemetry steps before splitting open the gallery curtains (replayable anytime from the footer).
- **Swiss Gallery Light & Obsidian Dark**: Zero-FOUC theme toggle with custom pixel Sun/Moon icons.
- **Floating Typography & GSAP Scroll Choreography**: Ambient floating labels, ScrollTrigger project gallery cards with interactive case-study modals, magnetic CTAs, infinite kinetic marquee, and a scroll-scrubbed pixel timeline tracker on `/about`.
- **Live GitHub & LeetCode Telemetry (Zero CORS)**: Server-side Next.js API routes (`/api/github` & `/api/leetcode`) with 30-minute ISR caching, graceful fallback mode, a 16-week pixel submission heatmap, and an inline **"Preview any handle"** tester.
- **Production Contact Route**: `/api/contact` with honeypot spam filtering and plug-and-play support for **Resend** or **Discord/Slack webhooks**.

---

## 1. Personalize in 60 Seconds

Open [`src/config/profile.ts`](src/config/profile.ts) and replace:
- `name`, `monogram`, `role`, `location`, `email`, and `socials`
- `githubUsername` and `leetcodeUsername` (live data activates automatically as soon as real handles are provided)
- `projects`, `experience`, `skills`, and `currently`

## 2. Run Locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## 3. Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Next.js is auto-detected).
3. *(Optional)* Add environment variables from `.env.example`:
   - `GITHUB_TOKEN` — raises GitHub API rate limits from 60 to 5,000 req/hr
   - `NEXT_PUBLIC_SITE_URL` — your production domain for `sitemap.xml` & OpenGraph
   - `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (or `CONTACT_WEBHOOK_URL`) — enables live email/webhook delivery on `/contact`
4. Click **Deploy**.
