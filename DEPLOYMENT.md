# 🚀 Deployment Guide

## Frontend → Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Set **Root Directory**: `frontend`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Deploy ✅

## Backend → Render

1. Go to [render.com](https://render.com) → **New Web Service**
2. Connect your GitHub repo
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npx prisma generate`
   - **Start Command**: `npm start`
4. Add all environment variables from `.env.example`
5. Deploy ✅

## Database → Neon (Free PostgreSQL)

1. Go to [neon.tech](https://neon.tech) → Create project
2. Copy the **Connection String**
3. Set as `DATABASE_URL` in Render environment variables
4. Run `npx prisma migrate deploy` in Render shell

## After Deployment

Update your frontend `.env`:
```
VITE_API_URL=https://your-backend.onrender.com/api
```

Update backend `.env`:
```
CLIENT_URL=https://your-frontend.vercel.app
```

## GitHub Upload

```bash
cd fullstack-auth-app
git init
git add .
git commit -m "feat: initial full stack auth system — Phase 2"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fullstack-auth-app.git
git push -u origin main
```
