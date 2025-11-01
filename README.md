# Faceless Shorts Agent

Faceless Shorts Agent is a Next.js application that transforms a single creative prompt into a full production package for YouTube Shorts. The agent outputs a hook, voiceover script, motion design beats, caption overlays, b-roll roadmap, soundtrack brief, and CTA guidance optimised for faceless vertical storytelling.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 9+
- An OpenAI API key with access to `gpt-4o` family models (optional but recommended)

### Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to use the agent locally.

### Environment variables

Copy `.env.example` to `.env.local` and provide the required secrets:

```
OPENAI_API_KEY=sk-...
# Optional: override default model
OPENAI_MODEL=gpt-4o-mini
```

If `OPENAI_API_KEY` is not set the app falls back to a deterministic mock response so you can still preview the workflow.

## 🧠 How It Works

1. Provide a detailed brief explaining the concept for your faceless YouTube Short.
2. The agent validates your inputs and sends the request to the `/api/generate` endpoint.
3. The server routes the prompt to OpenAI with a strict JSON schema, guaranteeing structured outputs for the UI.
4. The client renders the returned blueprint as voiceover beats, visual cues, b-roll, soundtrack notes, and CTA overlays ready for production.

## 🧩 Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- React 18 client components for interactive prompt handling
- Edge-ready API route orchestrating the generation agent
- CSS utility styling using handcrafted classes (no external framework)

## 🔄 Scripts

- `npm run dev` – start the development server
- `npm run build` – create an optimized production build
- `npm start` – run the production server locally
- `npm run lint` – lint the project with ESLint

## 📦 Deployment

To deploy with Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-19a66469
```

After deployment completes, verify the production URL:

```bash
curl https://agentic-19a66469.vercel.app
```

## 🛡️ Notes

- The generation endpoint logs errors to the server console only; user-facing messages remain concise.
- Response schema enforces consistent structure so downstream automation (caption rendering, text-to-speech, motion templates) can hook in easily.
- Extend `/lib/agent.ts` if you want to chain additional API calls (e.g., TTS, stock search) before returning the response.

---

Happy content creation! Prompt once, produce everywhere.
