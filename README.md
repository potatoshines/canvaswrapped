<div align="center">

<img src="public/icon.png" alt="Canvas Wrapped logo" width="96" />

# Canvas Wrapped

**Spotify Wrapped, but for your school year.**
Connect your Canvas account and get an animated, AI-written recap of how you *actually* did: your best class, your closest calls with deadlines, and a playful roast.

[**Try it live →**](https://canvaswrapped.tech/) · [**View the demo (no Canvas account needed)**](https://canvaswrapped.tech/?demo) · [Devpost](https://devpost.com/software/canvas-wrapped)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## What it does

Canvas Wrapped turns your raw Canvas LMS data into a story you can swipe through:

| Slide | What you see |
| --- | --- |
| 🎬 **Opening** | Your semester at a glance |
| 📈 **Performance** | Overall average, best and worst classes, how you compare to the class average |
| ⏰ **Discipline** | Late-submission rate and how late you usually are |
| 🔥 **Clutch** | Assignments turned in within 15 minutes of the deadline |
| 📊 **Comeback** | Whether your grades went up or down over the term |
| ✨ **Vibe Check** | An AI-written read on your academic personality |
| 🧬 **Archetype** | Your student persona, scored on 5 traits (clutch, high scorer, speedster, consistency, risk) |
| 📤 **Share** | A summary card to share with friends |

## How it works

```mermaid
flowchart LR
    A[User enters Canvas URL + access token] --> B["/api/analytics (Next.js route)"]
    B --> C[Canvas REST API<br/>profile, courses, enrollments,<br/>assignments, submissions]
    C --> D["computeAnalytics()<br/>pure TypeScript stats"]
    D --> E["LLM (K2-Think)<br/>archetype · caption · roast"]
    E --> F[Animated slides<br/>Framer Motion]
```

1. **Data collection.** The server calls the Canvas REST API with the user's token, follows the paginated `Link` headers, and fetches courses, enrollments, assignments and submissions in parallel.
2. **Analytics.** [`lib/analytics.ts`](lib/analytics.ts) computes per-course and cross-course stats with no network calls: weighted averages, late rate, deadline margins, clutch submissions, grade trend (first half compared with second half of the term), and an estimated percentile against the class mean.
3. **AI persona.** [`lib/llm.ts`](lib/llm.ts) sends the computed stats (not the raw data) to an LLM, which returns structured JSON: an archetype, trait scores, a summary, a vibe check and recommendations, plus a short caption and roast.
4. **Presentation.** [`app/page.tsx`](app/page.tsx) maps the result onto full-screen animated slides.

## 🔒 Privacy

- Your Canvas token is sent only to this app's own API route, which uses it to call Canvas on your behalf. It is **not stored**.
- Only aggregated statistics are sent to the LLM; raw submissions are not.
- You can revoke the token in Canvas at any time (**Account → Settings → Approved Integrations**).

## Getting started

### Just want to look around?

Open [canvaswrapped.tech/?demo](https://canvaswrapped.tech/?demo), or click **Try the demo with sample data** on the home page. Demo mode uses a made-up student ([`lib/demo-data.ts`](lib/demo-data.ts)) and calls neither Canvas nor the LLM, so it works even when the AI API is down.

### Use the hosted version

1. In Canvas, go to **Account → Settings → + New Access Token** and generate a token.
2. Open [canvaswrapped.tech](https://canvaswrapped.tech/), paste your school's Canvas URL (e.g. `https://canvas.yourschool.edu`) and the token.
3. Enjoy your Wrapped.

### Run locally

**Prerequisites:** Node.js 18+ and a [K2-Think](https://k2think.ai) API key.

```bash
git clone https://github.com/potatoshines/canvaswrapped.git
cd canvaswrapped
npm install
```

Create a `.env.local` file in the project root:

```bash
K2_API_KEY=your_api_key_here
```

Start the dev server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
├── page.tsx                 # Main flow: token input → loading → slides
├── instructions/page.tsx    # How to get a Canvas token
└── api/analytics/route.ts   # Canvas fetch → analytics → LLM pipeline
lib/
├── analytics.ts             # Pure stats engine
├── llm.ts                   # LLM prompts and response parsing
├── demo-data.ts             # Sample result for demo mode
└── types.ts                 # Shape of the /api/analytics response
components/
├── wrapped/slides/          # One component per slide
└── ui/                      # shadcn/ui primitives
```

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling and animation:** Tailwind CSS 4, shadcn/ui, Framer Motion
- **AI:** K2-Think v2 (MBZUAI) via an OpenAI-compatible chat completions API
- **Data:** Canvas LMS REST API
- **Hosting:** Vercel

## Built at a hackathon

Canvas Wrapped was built by a team at a hackathon. See the [Devpost page](https://devpost.com/software/canvas-wrapped) for the full story.
