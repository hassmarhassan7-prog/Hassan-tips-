# Vercel Deployment Guide for Hassan Tips

This project is fully pre-configured for one-click deployment on **Vercel**.

---

## 1. Quick Deploy via Vercel Dashboard

1. Push or export this repository to **GitHub / GitLab / Bitbucket**.
2. Go to [vercel.com](https://vercel.com) and click **"Add New..." > "Project"**.
3. Import your repository.
4. Vercel will automatically detect Vite and apply the settings from `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `vite build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Environment Variables"** and add:
   - `GEMINI_API_KEY`: *(Your Google Gemini API Key)*
6. Click **"Deploy"**.

---

## 2. Deploy via Vercel CLI

If you have the Vercel CLI installed:

```bash
# Login to Vercel
npx vercel login

# Deploy preview
npx vercel

# Deploy to production
npx vercel --prod
```

When prompted for environment variables, enter `GEMINI_API_KEY`.

---

## 3. Architecture on Vercel

- **Frontend (SPA)**: Static files are compiled to `/dist` and served via Vercel's global Edge CDN.
- **Serverless API**: 
  - `/api/health`: Health status endpoint.
  - `/api/ai/update-fixtures`: Real-time AI prediction and fixture update engine powered by Gemini 3.7 Flash with automatic offline statistical fallback.
- **Rewrites (`vercel.json`)**: All single-page application routes are seamlessly routed to `index.html`.
