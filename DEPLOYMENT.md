# Deployment

## Live Links
- Frontend: https://library-management-system-capstone-azure.vercel.app
- Backend: https://library-management-system-capstone-4.onrender.com
- Repo: https://github.com/Aphane-ginah/library-management-system-capstone

## Frontend - Vercel
- Root Directory: `client`
- Build Command: `npm run build`
- Env Var: `VITE_API_URL` = Backend Render URL
- Steps: Connected GitHub repo to Vercel, set Root to client, set VITE_API_URL, Deploy

## Backend - Render
- Root Directory: `api`
- Build Command: `npm install && npx prisma generate && npm run build`
- Start Command: `npm run start:prod`
- Env Vars: `DATABASE_URL`, `JWT_SECRET`
- Steps: Created Web Service on Render, connected GitHub repo, set Root to api, added env vars, Deploy

## Issues Fixed
1. CORS enabled on backend to allow Vercel frontend to call API
2. Prisma generate added to build command - fixed build failing
3. Screenshots 404 - fixed by renaming files to match README
4. Render free tier sleeps - first load takes ~50 seconds, need to wake backend before demo