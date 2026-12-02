# Alexandra Community Library - Library Management System
SDG 4: Quality Education
Solo Capstone by [YOUR FULL NAME] — Alexandra, Gauteng

## Live Links
Frontend: [paste your Vercel link when you have it]
Backend: [paste your Render link when you have it]

## Demo Login
Librarian: librarian@test.com / password123
User: user@test.com / password123

## Features
- Catalog search by title, author, genre
- Auth with JWT + Admin guard
- Reading List
- Borrow Tracking + Fines (R5 per day late) + Reading Streak
- Space Booking with conflict check
- Admin Dashboard
- Advanced Feature: Book Reviews & Star Ratings

## How to run locally
Frontend:
cd client
npm install
npm run dev

Backend:
cd api
npm install
npx prisma generate
npm run start:dev

## Tests
cd api
npm test
