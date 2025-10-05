# PromptCraft™ — React + Tailwind Prototype

This is a front-end prototype of **PromptCraft™** — an Apple-inspired prompt engineering tool.

Features included:
- Hero landing and CTA
- ChatGPT-style input area (single free-text field)
- Live Outcome Preview that updates as you type
- "What the Bot Understands" card that extracts tone, constraints, and format (heuristic)
- Suggestion chips and boosters
- Prompt history saved in localStorage
- Theme toggle (light/dark)
- Simulated AI integration; optional OpenAI API key support (client-side, store at your own risk)

## Run locally

Requirements: Node 18+, npm.

1. Install:
```
npm install
```

2. Run dev server:
```
npm run dev
```

3. Build:
```
npm run build
```

## Optional: Connect to OpenAI (client-side, not recommended for production)

You can paste your OpenAI API key in the browser developer console with:
```
localStorage.setItem('pc_openai_key','sk-...')
```
Then use **Try with AI**. This prototype will make a direct request to OpenAI from the browser — this is *not secure for production*. For production, use a serverless function or backend proxy.

## Deploy

This is a static front-end (Vite build). You can deploy to Vercel, Netlify, or any static host.

