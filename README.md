# SymptoCare AI Pro – Intelligent Healthcare Assistant Platform

**SymptoCare AI Pro** is an enterprise-grade AI-powered healthcare assistant platform. This ecosystem features advanced clinical chatbot consultations, symptom checker severity classifications, pathological risk scoring, appointment bookers, PDF reports OCR values extractors, and voice command controls.

---

## 🚀 Tech Stack

* **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Axios.
* **Backend**: Node.js, Express.js, TypeScript.
* **Database**: PostgreSQL 16, Prisma ORM.
* **Security & Auth**: JWT access tokens, rotated Refresh Token cookies, BCrypt hashing, RBAC role restrictions, Zod schema validations, IP rate limiters.
* **Inference Layer**: Tesseract.js (Client OCR), Local NLP medical databases, streaming SSE chat.

---

## 📁 Repository Directory Structure

```
symptocare-ai-pro/
├── docker-compose.yml       # Dev PostgreSQL and pgAdmin containers
├── docker-compose.prod.yml  # Production topology stack (reverse proxy, database, app)
├── nginx.conf               # Nginx reverse proxy routes proxy rules
├── test_suite.js            # Automated Node integration test suite
├── README.md                # General readme overview
├── SYSTEM_ARCHITECTURE.md   # Detailed systems structural layers docs
├── API_DOCUMENTATION.md     # Express routes schema payloads documentation
├── DEPLOYMENT_GUIDE.md      # Docker configurations release instructions
├── USER_GUIDE.md            # Patient/Doctor guides walkthrough
├── RESUME_SHOWCASE.md       # Resume descriptions & interview summaries
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma    # Prisma PostgreSQL model definitions
│   │   └── seed.ts          # DB Seeding script for patient/doctor/admin test logs
│   ├── src/                 # REST Express controllers, middlewares, routes, and services
│   └── package.json
└── frontend/
    ├── src/
    │   ├── app/             # Next.js App router dashboard routes (/dashboard, /chat, etc.)
    │   ├── components/      # UI Sidebar navigation, charts, gauges
    │   ├── context/         # React AuthContext session manager
    │   └── services/        # Axios API clients & SSE stream parser
    └── package.json
```

---

## ⚡ Quick-Start Local Development

### 1. Boot up the Database (Docker Compose)
In the root directory, start the PostgreSQL container:
```bash
docker compose up -d
```

### 2. Set up the Backend Server
```bash
cd backend
npm install
npx prisma db push
npx prisma db seed
npm run dev
```
*API is listening on `http://localhost:5000`.*

### 3. Set up the Next.js Frontend
```bash
cd ../frontend
npm install
npm run dev
```
*Frontend mounts on `http://localhost:3000`.*

---

## 🔒 Default Test Accounts

Seed defaults (password for all: `123`):
* **Admin Profile**: `admin@SymptoCare AIpro.com`
* **Doctor Profile (Cardiology)**: `doctor@SymptoCare AIpro.com`
* **Patient Profile**: `patient@SymptoCare AIpro.com`
