
# Imperium Emintra Careers - Next.js Deployment (Vercel-ready)

This repository is a ready-to-deploy Next.js + Tailwind project for the **Imperium Emintra Careers** landing page.
It is configured for one-click deployment on **Vercel** and the intended default site name is **imperium-emintra.vercel.app**.

## What's included
- pages/index.js (landing page with packages and comparison table)
- pages/_app.js (global css import)
- public/favicon.ico (placeholder)
- styles/globals.css (Tailwind base)
- tailwind.config.js and postcss.config.js
- package.json with required dependencies
- vercel.json (Vercel settings)
- README with deploy steps

## Deploy to Vercel (Quick)
1. Sign in to https://vercel.com with your GitHub account.
2. Create a new GitHub repository and push the contents of this folder.
3. In Vercel, click **New Project** → Import from GitHub → choose the repo.
4. Use defaults; Vercel will detect Next.js. Deploy.
5. Your site will be available at `imperium-emintra.vercel.app` (or a similar slug).

## Local run (optional)
- Install dependencies: `npm install`
- Run dev server: `npm run dev`
- Open http://localhost:3000

