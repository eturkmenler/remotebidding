# Remote.com – Google Ads Intelligence Dashboard

Competitor ad monitoring tool for the keyword "remote".

## Deploy to Vercel

1. Push this folder to a **private GitHub repo**
2. Go to [vercel.com](https://vercel.com) → New Project → import from GitHub
3. Vercel auto-detects Vite → click **Deploy**
4. Once deployed: **Project Settings → Environment Variables**
5. Add: `ANTHROPIC_API_KEY` = your key from console.anthropic.com
6. **Redeploy** so the env var takes effect
7. Share the live URL with your team

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file for Live Fetch to work locally:
```
ANTHROPIC_API_KEY=sk-ant-...
```
