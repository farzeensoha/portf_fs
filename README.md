# Farzeen Soha — Portfolio

A modern, immersive, fully manageable personal portfolio with a hidden admin dashboard and EmailJS-powered contact form.

**Stack:** React + Tailwind CSS + Framer Motion + Shadcn UI · FastAPI · MongoDB · EmailJS

---

## ✨ Features
- **Hero** with crossfade background carousel and animated entrance.
- **Experience & Education timeline** with subtle scroll reveals.
- **"Me, not in the audience"** horizontal-scroll gallery with markdown descriptions.
- **Certifications** grid with hover-zoom previews.
- **Projects** bento layout with tech-stack badges & GitHub links.
- **Skills** pill grid grouped by category.
- **Contact form** that emails directly to `sohafarzeen@gmail.com` (via EmailJS — free, no SMTP).
- **Admin dashboard** at `/admin` (password-protected) to manage every section dynamically.

---

## 🚀 Local setup

### 1. Backend (FastAPI + MongoDB)
```bash
cd backend
pip install -r requirements.txt
# Start MongoDB locally (or update MONGO_URL to point to your cluster)
# Configure backend/.env
uvicorn server:app --reload --port 8001
```

`backend/.env`
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="portfolio_db"
CORS_ORIGINS="*"
ADMIN_PASSWORD="choose-a-strong-password"
ADMIN_TOKEN_SECRET="some-random-secret"
```

### 2. Frontend (React)
```bash
cd frontend
yarn install
yarn start
```

`frontend/.env`
```
REACT_APP_BACKEND_URL=http://localhost:8001
REACT_APP_EMAILJS_PUBLIC_KEY=
REACT_APP_EMAILJS_SERVICE_ID=
REACT_APP_EMAILJS_TEMPLATE_ID=
REACT_APP_CONTACT_EMAIL=sohafarzeen@gmail.com
```

The site will run at `http://localhost:3000`. The admin dashboard is at `/admin` (default password is `farzeen@admin2026` — **change it via `ADMIN_PASSWORD` in backend/.env**).

---

## ✉️ EmailJS setup (3 minutes, free)

1. Sign up at https://www.emailjs.com (free tier: 200 emails / month).
2. **Add Email Service** → connect Gmail (the inbox that will receive contact submissions).
3. **Create Email Template** with these template variables:
   - `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`, `{{reply_to}}`, `{{to_email}}`
   - Set "To Email" to `{{to_email}}` and "Reply-To" to `{{reply_to}}`.
   - (Optional) Add a Variable Attachment named `attachment` with filename `{{attachment_filename}}` to support file uploads.
4. Copy the three keys from your EmailJS dashboard and paste them into `frontend/.env`:
   ```
   REACT_APP_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxxx
   REACT_APP_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   ```
5. Restart the frontend. The contact form will start sending.

If keys are missing, the form gracefully shows a setup notice instead of failing silently.

---

## 🛠️ Admin Dashboard

Open `/admin`, log in with `ADMIN_PASSWORD`. From the **Section dropdown** pick:
- Profile · Hero Images · Experience · Education · Events · Certifications · Projects · Skills

Add / edit / delete items with conditional inputs per section. Images can be uploaded from your machine (stored as base64 in MongoDB) **or** pasted as URL.

---

## 🌐 Deploy

### Frontend → Vercel / Netlify
1. Push to GitHub.
2. Import the repo in Vercel/Netlify, set the **Root** to `frontend/`, **Build command** `yarn build`, **Output** `build/`.
3. Add the 5 `REACT_APP_*` env vars in the dashboard.

### Backend → Render / Railway / Fly.io
1. Use the `backend/` folder.
2. Start command: `uvicorn server:app --host 0.0.0.0 --port $PORT`.
3. Add env vars: `MONGO_URL`, `DB_NAME`, `ADMIN_PASSWORD`, `ADMIN_TOKEN_SECRET`, `CORS_ORIGINS`.
4. Use MongoDB Atlas (free tier) for the database. Whitelist `0.0.0.0/0` or the host IPs.
5. After deploy, set `REACT_APP_BACKEND_URL` to the backend's public URL.

---

## 📁 Project structure
```
backend/
  server.py          # FastAPI app, all CRUD endpoints
  requirements.txt
  .env
frontend/
  src/
    components/      # Navbar, Hero, Timeline, AudienceGallery, Certifications,
                     # Projects, Skills, Contact, Footer
    pages/           # Portfolio.jsx, Admin.jsx
    services/api.js  # API helper + token storage
    App.js
    index.css
  package.json
```

---

## 📝 License
MIT — free to fork & adapt.
