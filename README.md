# MindCrawller Global – React Portfolio (Vite + React 18)

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production files in /dist

## Contact form (where messages go)
- **Send Message** → your inbox (mediconeckt@gmail.com) via Web3Forms (free).
  1. Go to https://web3forms.com, enter mediconeckt@gmail.com, copy the Access Key from the email.
  2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your_key` (on Vercel/Netlify add it under Environment Variables).
  Without a key, the button opens the visitor's email app instead.
- **Send on WhatsApp** → opens WhatsApp chat with +91 90095 55930 with the message prefilled.

## Edit content
- Company details: `src/config.js`
- Services, projects, tools, process, reviews: `src/data.js`
- Replace sample reviews with real client feedback (names only with permission).
- Logo files: `src/assets/logo-dark.png` and `logo-light.png`

## Deploy (free) – Vercel
1. Create a GitHub repo and push this folder.
2. vercel.com → Add New Project → import the repo (Framework: Vite, build `npm run build`, output `dist`).
3. Add env var `VITE_WEB3FORMS_KEY`, then Deploy.
4. Domain: Project → Settings → Domains → add e.g. `portfolio.mindcrawller.com`, then add the CNAME record Vercel shows at your DNS provider.
(Netlify works the same: build `npm run build`, publish `dist`.)
