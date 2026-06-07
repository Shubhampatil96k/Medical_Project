# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.3.0-phase4] - 2026-06-01

### Added
- **Dynamic Metrics calculations**: Added vitals score computations in `patient.ts` controller scoring BMI, blood pressure, pulse, and sleep logs.
- **REST Endpoints Mapping**: Created versioned routing pathways:
  - `/api/v1/patients/profile` & `/api/v1/patients/metrics` for vitals logging.
  - `/api/v1/doctors` & `/api/v1/doctors/patients` & `/api/v1/doctors/notes` for clinical profiles, patient index trackers, and doctor notes writing.
  - `/api/v1/appointments` & `/api/v1/appointments/:id/status` & `/api/v1/appointments/:id/reschedule` for booking flows.
  - `/api/v1/admin/users` & `/api/v1/admin/analytics` & `/api/v1/admin/audit-logs` for admin platforms monitoring.
- **Enterprise-Grade UI Dashboards**:
  - `Patient Dashboard` (`/dashboard`): displays vitals widgets, health progress ring, recent reports, and quick vitals logger overlays.
  - `Doctor Dashboard` (`/doctor`): features patient search boxes, schedule queue approvals (accept/reject/complete triggers), and clinical note editors writing to the database.
  - `Admin Dashboard` (`/admin`): renders system resource gauges (CPU/RAM metrics), db connection states, accounts toggles, and live-scrolling security Audit logs console.
  - `Appointments Panel` (`/appointments`): Patient schedules pickers with doctor drop-downs and proposed timings calendars.

---

## [1.2.0-phase3] - 2026-06-01

### Added
- **AI Service Enhancements**:
  - Implemented streaming SSE (Server-Sent Events) tokens in `ai.ts` service with automatic fallbacks.
  - Implemented high-fidelity local medical NLP rule-engines for symptom matching (classification, severity categories) and pathology risk indicators (BMI factors, blood pressure ranges).
- **Inference Controllers & Routes**:
  - Formed `/api/v1/ai/chat/sessions` endpoints to manage, search, and pin user conversations.
  - Formed streaming `/api/v1/ai/chat/sessions/:id` endpoint for live chat response feeds.
  - Formed `/api/v1/ai/symptom-check` and `/api/v1/ai/predict-risk` endpoints to save clinical logs to database tables (`SymptomCheck`, `DiseasePrediction`).
- **Interactive UI Pages**:
  - Created ChatGPT-style Chat Panel (`/chat`) with sidebar conversation logs, pinning triggers, search inputs, and automatic message list scroll managers.
  - Created Symptom Checker Panel (`/symptoms`) featuring a presets checklist and custom symptom drawers displaying severity alarms and clinical indicators.
  - Created Disease Risk Predictor Page (`/predictions`) parsing vital signs to render circular SVG gauge dials representing chronic cardiovascular, diabetic, hypertensive, and obesity hazards.

---

## [1.1.0-phase2] - 2026-06-01

### Added
- **Database & Seeding Setup**: Established `seed.ts` which inserts default admin (`admin@SymptoCare AIpro.com`), cardiologist doctor (`doctor@SymptoCare AIpro.com`), and patient (`patient@SymptoCare AIpro.com`) accounts with passwords (`password123`).
- **Core Services Layer**:
  - `AuditService`: Transaction audit logging logic.
  - `StorageService`: Local folder uploads controller.
  - `AIService`: Medical chatbot, symptom checker, and risk analysis backend brain.
  - `NotificationService`: Internal communication alerts creator.
- **Security Middlewares**:
  - Token-Based Auth Guard (`auth.ts` / RBAC permissions).
  - Sliding Window Rate Limiting (`rateLimiter.ts`).
  - Request Input validation middleware (`validation.ts` powered by Zod).
  - Global Error Interceptor (`error.ts`).
- **Authentication Endpoints**: Express REST actions for register, login, refresh token rotation, and logging out.
- **Frontend Infrastructure**:
  - Created standard Next.js 15 routing parameters, Axios client wrapper (`api.ts`), and global `AuthContext` provider.
  - Formed fully styling-compatible `globals.css` containing tokens, colors, custom scrollbars, and glassmorphism helpers.
  - Created animated Login page (`/login`) and clinical onboarding Register page (`/register`) supporting dynamic doctor registration fields.

---

## [1.0.0-phase1] - 2026-06-01

### Added
- Decoupled full-stack architecture design (Next.js 15 + Express.js).
- Full Prisma Database schema with 14 connected PostgreSQL models (`users`, `patients`, `doctors`, `appointments`, `chat_sessions`, `chat_messages`, `medical_reports`, `prescriptions`, `notifications`, `health_metrics`, `symptom_checks`, `disease_predictions`, `audit_logs`, `settings`).
- Docker Compose configuration for local PostgreSQL 16 and pgAdmin service orchestration.
- API Route mapping design for authentication, user profiles, clinical management, and AI services.
- HSL theme-compliant UI Wireframes design token system.
