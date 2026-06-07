# Resume Showcase & Interview Guide

This guide is designed to help you display and explain **SymptoCare AI Pro** on your resume and during technical job interviews.

---

## 1. Professional Resume Description (Bullet Points)

* **SymptoCare AI Pro – Full-Stack Enterprise AI Healthcare Assistant Platform**
  * Architected a secure, decoupled full-stack health-tech platform using **Next.js 15 (App Router)**, **Express.js**, and **TypeScript**, handling role-based authorization for Patients, Doctors, and Admins.
  * Designed a relational database schema utilizing **PostgreSQL 16** and **Prisma ORM** mapping 17 tables, implementing cascading deletes, unique indexes, and audit logging to maintain transactional integrity.
  * Implemented a Server-Sent Events (SSE) streaming chatbot with contextual conversation history memory and medical emergency keyword detection (evaluating cardiac, respiratory, and stroke symptoms).
  * Built a high-fidelity Clinical Symptom Checker and Pathological Disease Risk engine that processes vitals to predict cardiovascular, diabetic, hypertensive, and obesity risks.
  * Secured backend API endpoints using JWT access tokens, rotated Refresh Token cookies, BCrypt hashing, Zod schemas body validations, and IP sliding window rate limiters.
  * Developed an interactive Administrator KPI dashboard rendering active server resource allocations (CPU, heap usage in MB) and scrolling audit trails.

---

## 2. Technology Stack & Key Highlights

* **Frontend Architecture**: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, Axios Client.
* **Backend Architecture**: Node.js, Express.js, TypeScript, Multer, Zod, BCrypt, JWT.
* **Database & Infrastructure**: PostgreSQL 16, Prisma ORM, Nginx Proxy, Docker, Docker Compose.

---

## 3. Interview Explanation Guide (Q&A)

### Q1: How does the AI chatbot stream messages, and how is context managed?
**Answer**: "The chatbot uses Server-Sent Events (SSE) via Express headers (`Content-Type: text/event-stream`). On every prompt, the API fetches the session's chat history from the `chat_messages` table, formats it into a conversation transcript, and feeds it into the inference engine. This gives the AI context awareness. Once the stream ends, the complete AI response is written back to the database."

### Q2: How did you implement the security architecture and protect health records?
**Answer**: "We implemented a dual-token JWT flow. The short-lived Access Token is kept strictly in-memory (in React state) to protect against XSS. The Refresh Token is stored as a secure, `httpOnly`, `sameSite=strict` cookie. On token refresh, we perform database-level token rotation, immediately revoking the previous session token. All endpoints are protected by Role-Based Access Control (RBAC) middleware, and database cascades ensure HIPAA-compliant deletion cleanup."

### Q3: How did you avoid fake metrics on the Admin Dashboard?
**Answer**: "Instead of simulated or mock charts, the Admin panel queries the Node runtime directly. We query `process.memoryUsage()` to fetch heap details, `process.cpuUsage()` for CPU times, and test active PostgreSQL connection states using query probes (`SELECT 1`). An Express middleware tracks request volumes, and active session counts are calculated from the `refresh_tokens` table in the database."
