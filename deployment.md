# Deployment
Frontend: Vercel - Root: client - Build: npm run build - Env: VITE_API_URL
Backend: Render - Root: api - Build: npm install && npx prisma generate && npm run build - Start: npm run start:prod - Env: DATABASE_URL, JWT_SECRET
Issues fixed: CORS enabled, Prisma generate on build