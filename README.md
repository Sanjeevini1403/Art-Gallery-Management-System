# 🎨 ArtSpace — Art Gallery Management System

A full-stack web app for browsing, uploading, and purchasing artworks, with an artist dashboard and admin panel.

**Stack:** Next.js (React) frontend · Node.js/Express backend · MongoDB database

---

## ✨ Features

- 🖼️ Browse artworks — search, filter by category, sort, price range
- 🛒 Cart + Checkout with **Cash on Delivery**
- 📧 Order confirmation email
- 🎨 Artist login & artwork upload
- 📊 Artist dashboard — manage artworks, view & update order status
- 👨‍💼 Admin login panel
- ❤️ Wishlist
- 📱 Fully responsive UI

---

## 📁 Project Structure

```
Art-Gallery-Management-System/
└── art-gallery-management/
    ├── backend/          # Node.js + Express + MongoDB API
    │   ├── server.js
    │   ├── uploads/      # uploaded artwork images
    │   └── .env          # environment variables (not committed)
    └── frontend/         # Next.js app
        └── app/
            ├── page.js           # home page
            ├── checkout/         # checkout flow
            ├── upload/           # artist artwork upload
            ├── login/            # artist login
            ├── register/         # artist registration
            ├── admin/            # admin login
            ├── user-login/       # quick user login
            ├── dashboard/        # artist dashboard
            └── wishlist/         # wishlist page
```

---

## 🚀 Getting Started (Local Setup)

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- MongoDB — local install, or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Backend

```bash
cd art-gallery-management/backend
npm install
```

Create a `.env` file (see `.env.example`):

```
MONGODB_URI=mongodb://127.0.0.1:27017/artgallery
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@artgallery.com
ADMIN_PASSWORD=change-this-password
```

Run the server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

> **Port already in use?** Something else is using port 5000. Either free it up
> (`netstat -ano | findstr :5000` on Windows, then `taskkill /PID <pid> /F`),
> or change `PORT` in `.env` and set `NEXT_PUBLIC_API_URL` in the frontend to match.

### 2. Frontend

```bash
cd art-gallery-management/frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000`.

For local dev you don't need to set `NEXT_PUBLIC_API_URL` — it defaults to `http://localhost:5000`.

---

## 🌐 Deployment

Recommended free-tier stack:

| Part | Service |
|---|---|
| Database | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) |
| Backend | [Render](https://render.com) |
| Frontend | [Vercel](https://vercel.com) |

1. Create a MongoDB Atlas cluster → copy the connection string into `MONGODB_URI`.
2. Deploy `art-gallery-management/backend` to Render (`render.yaml` included). Set env vars: `MONGODB_URI`, `EMAIL_USER`, `EMAIL_PASS`, `FRONTEND_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. Deploy `art-gallery-management/frontend` to Vercel. Set `NEXT_PUBLIC_API_URL` to your deployed Render backend URL.
4. Update the backend's `FRONTEND_URL` env var to your Vercel URL (for CORS).

---

## 🔑 Default Logins

| Role | Route | Notes |
|---|---|---|
| Admin | `/admin` | Uses `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` |
| Artist | `/login` | Register a new artist at `/register`, or use `/api/create-test-artist` |
| Quick user | `/user-login` | Name-only demo login |

---

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **File uploads:** Multer
- **Email:** Nodemailer (Gmail)

---

## ⚠️ Security Note

Never commit your real `.env` file (with real email/DB credentials) to GitHub. A `.gitignore` is included for the backend to prevent this.
