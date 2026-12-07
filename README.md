# Alexandra Community Library
### Library Management System

**SDG 4: Quality Education | Solo Capstone by Aphane Ginah — Alexandra, Gauteng**

A library that fits in your pocket. Built for my community, by someone from my community.
In Alexandra, getting to a library shouldn't be hard. This app lets our community search books, borrow, reserve space, and keep reading — even from a phone.

---

## Live Links
**Frontend:** https://library-management-system-capstone-azure.vercel.app
**Backend:** https://library-management-system-capstone-4.onrender.com

> ⚠️ Note: Backend is on Render Free tier, so first load may take ~50 seconds while it wakes up. Please wait and refresh if needed.

---
## 📸 Screenshots

### Login
![Login](IMG_5177.png)

### Home / Dashboard
![Home](IMG_5178.png)

### Books Catalogue
![Catalog](IMG_5173.png)

### Members
![Members](IMG_5174.png)

## 🔑 Try It Now - Demo Login

No need to sign up, just log in:

| Role | Email | Password |
| --- | --- | --- |
| Librarian / Admin | librarian@test.com | password123 |
| Member / User | user@test.com | password123 |

Tip: Log in as Librarian to see the Admin Dashboard. Log in as User to see Reading List + Borrowing.

---

## ✨ What It Can Do

### For Everyone:

- 🔍 Catalog Search — Find books by title, author, or genre in seconds
- 📖 Reading List — Save books you want to read later
- ⭐ Book Reviews & Star Ratings — Rate books, see what others loved

### For Members:

- 📚 Borrow Tracking — See what you borrowed, when it's due
- 💸 Fines Made Fair — R5 per day late, shown clearly. No surprises.
- 🔥 Reading Streak — Keep your streak alive. Small wins, every day.

### For Librarians:

- 🛡️ Secure Auth with JWT + Admin Guard — Only admins can manage books & users
- 📊 Admin Dashboard — Books, members, loans, fines — all in one place
- 🏫 Space Booking with Conflict Check — Book a study space, no double-booking. If it's taken, it tells you.

---
## 🧪 Testing

Manual testing was done on the live deployed site:

- Login with valid credentials - Works ✅
- Dashboard loads all stats - Works ✅
- View Books Catalogue - Works ✅
- Search books by title - Works ✅
- View Members list - Works ✅
- Add new book - Works ✅
- Add new member - Works ✅

Tested on Chrome mobile and desktop.

## 🛠️ Tech Stack

**Frontend:** React + Vite + Tailwind CSS
**Backend:** Node.js + Express
**Database:** PostgreSQL (Render)
**Auth:** JWT
**Deployment:** Vercel (Frontend) + Render (Backend)

---

## 🚀 How To Run Locally

You need 2 terminals — one for Frontend, one for Backend.

### 1. Frontend (client)
```bash
cd client
npm install
npm run dev
