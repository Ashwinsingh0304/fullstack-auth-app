# 🔐 Full Stack Auth System — Phase 2

A production-ready authentication & authorization system with React, Node.js, Express, Prisma ORM, PostgreSQL, Redux Toolkit, JWT Refresh Tokens, Role-Based Access Control, and Email Verification.

---

## 📁 Project Structure

```
fullstack-auth-app/
├── frontend/          # React + Redux Toolkit + React Router
└── backend/           # Node.js + Express + Prisma + PostgreSQL
```

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/fullstack-auth-app.git
cd fullstack-auth-app
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env        # Fill in your values
npm install
npx prisma migrate dev      # Run DB migrations
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
cp .env.example .env        # Fill in your values
npm install
npm run dev
```

---

## 🌐 Environment Variables

### Backend `.env`
```
DATABASE_URL=postgresql://user:password@localhost:5432/authdb
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:5173
PORT=5000
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api
```

---

## ✅ Features

| Feature | Status |
|---|---|
| JWT Access + Refresh Tokens | ✅ |
| Email Verification | ✅ |
| Forgot/Reset Password | ✅ |
| Role-Based Access Control (Admin/User) | ✅ |
| Protected Routes | ✅ |
| Redux Toolkit State Management | ✅ |
| Prisma ORM + PostgreSQL | ✅ |
| React Router v6 Navigation | ✅ |
| User Dashboard | ✅ |
| Deployed on Vercel + Render | ✅ |

---

## 🔗 Deployment

- **Frontend**: Vercel → [vercel.com](https://vercel.com)
- **Backend**: Render → [render.com](https://render.com)
- **Database**: Neon/Supabase (PostgreSQL)

See `DEPLOYMENT.md` for full guide.

---

## 👨‍💻 Tech Stack

- **Frontend**: React 18, Vite, Redux Toolkit, React Router v6, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, Prisma ORM, JWT, Nodemailer, bcryptjs
- **Database**: PostgreSQL
- **Auth**: JWT Access Token (15m) + Refresh Token (7d)
