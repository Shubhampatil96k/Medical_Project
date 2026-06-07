# API Design Specification (v1)

This document maps the HTTP REST endpoints for the **SymptoCare AI Pro** platform backend.

All routes are prefixed with `/api/v1`.
Standard authorization is handled via bearer tokens (`Authorization: Bearer <JWT_ACCESS_TOKEN>`).

---

## Role Permissions & Security Access Matrix

We define three roles in the system with hierarchical access permissions:

1. **Patient (`PATIENT`)**: Access to their own health records, chat histories, metric tracking, and appointment requests. Cannot access other patients' details, clinical doctor notes, or admin tools.
2. **Doctor (`DOCTOR`)**: Access to review their scheduled appointments, write clinical notes (`doctor_notes`), issue prescriptions, and check details of patients assigned to them. Cannot access admin logs or global platform settings.
3. **Admin (`ADMIN`)**: Global system administrator with access to user account management (suspension, activation), live system analytics, audit logs, and diagnostic performance charts.

---

## Endpoint Details

### 1. Authentication & Session Control (`/api/v1/auth`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `POST` | `/register` | Create a new user (default role: PATIENT) | None | All | `{ email, password, firstName, lastName, phone }` |
| `POST` | `/login` | Authenticate user, returns access & refresh tokens | None | All | `{ email, password }` |
| `POST` | `/refresh` | Generates a new access token using a refresh token | None | All | `{ refreshToken }` |
| `POST` | `/logout` | Invalidates user refresh token and logs out | JWT | All | `{ refreshToken }` |
| `GET` | `/me` | Get the currently authenticated user profile | JWT | All | None |
| `POST` | `/verify-otp` | Mock verification endpoint for email/phone | JWT | All | `{ code }` |

---

### 2. Patients & Medical Profiles (`/api/v1/patients`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/profile` | Get logged-in patient profile details | JWT | PATIENT | None |
| `PUT` | `/profile` | Update profile (dateOfBirth, gender, bloodType, etc.) | JWT | PATIENT | `{ dateOfBirth, gender, bloodType, height, weight, emergencyContact }` |
| `GET` | `/metrics` | Get health metrics history | JWT | PATIENT, DOCTOR | Query parameters: `?limit=10` |
| `POST` | `/metrics` | Log new health metrics (updates BMI, generates health score) | JWT | PATIENT | `{ systolicBP, diastolicBP, heartRate, oxygenLevel, sleepHours, weight, height }` |

---

### 3. Doctors & Clinical Info (`/api/v1/doctors`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/` | List all doctors with filtering and availability | JWT | PATIENT, ADMIN | Query parameters: `?specialization=Cardiology` |
| `GET` | `/profile` | Get doctor details (from logged-in session) | JWT | DOCTOR | None |
| `PUT` | `/profile` | Update specialization, fee, bio, availability | JWT | DOCTOR | `{ specialization, licenseNumber, consultationFee, availability, bio }` |
| `GET` | `/patients` | Get list of patients under this doctor's care | JWT | DOCTOR | None |
| `POST` | `/notes` | Create a clinical doctor note for an appointment | JWT | DOCTOR | `{ patientId, appointmentId?, note }` |
| `GET` | `/notes/:patientId` | Read clinical notes written for a specific patient | JWT | DOCTOR | None |

---

### 4. Appointments (`/api/v1/appointments`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/` | Fetch appointments list for the logged-in user | JWT | All | None (filtered dynamically by role) |
| `POST` | `/` | Book a new slot | JWT | PATIENT | `{ doctorId, dateTime, reason }` |
| `PUT` | `/:id/status` | Approve, reject, or complete appointment | JWT | DOCTOR, ADMIN | `{ status: "APPROVED" \| "REJECTED" \| "COMPLETED", notes? }` |
| `PUT` | `/:id/reschedule` | Propose alternative date/time | JWT | All | `{ dateTime }` |

---

### 5. Prescriptions (`/api/v1/prescriptions`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/` | Retrieve list of prescriptions | JWT | PATIENT, DOCTOR | None |
| `POST` | `/` | Issue new prescription | JWT | DOCTOR | `{ patientId, appointmentId?, medications: [{ name, dosage, duration, frequency }], instructions }` |
| `GET` | `/:id/download` | Generate download link / print schema for pdf | JWT | PATIENT, DOCTOR | None |
| `PUT` | `/:id/status` | Discontinue or update prescription status | JWT | DOCTOR | `{ status: "COMPLETED" \| "DISCONTINUED" }` |

---

### 6. AI & Diagnostic Core (`/api/v1/ai`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/chat/sessions` | List patient's chatbot conversations | JWT | PATIENT | None |
| `POST` | `/chat/sessions` | Initialize a new chatbot chat session | JWT | PATIENT | `{ title? }` |
| `GET` | `/chat/sessions/:id` | Get full message logs for a session | JWT | PATIENT | None |
| `POST` | `/chat/sessions/:id` | Send message to AI and stream/receive output | JWT | PATIENT | `{ message }` |
| `POST` | `/symptom-check` | Execute AI assessment on symptoms | JWT | PATIENT | `{ symptoms: [string] }` |
| `POST` | `/predict-risk` | Calculate disease risk percentages | JWT | PATIENT | `{ age, weight, height, systolicBP, diastolicBP, symptoms: [string] }` |
| `POST` | `/report-analyzer` | Upload file (multipart form data) and analyze | JWT | PATIENT | File upload parameter `file` (PDF/PNG/JPG) |

---

### 7. Notifications & settings (`/api/v1/notifications` & `/api/v1/settings`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/notifications` | Get in-app alerts | JWT | All | Query parameters: `?unreadOnly=true` |
| `PUT` | `/notifications/:id/read` | Mark alert as read | JWT | All | `{}` |
| `GET` | `/settings` | Get user UI and notification preferences | JWT | All | None |
| `PUT` | `/settings` | Update user settings | JWT | All | `{ theme, language, emailNotifications, pushNotifications, smsNotifications }` |

---

### 8. Admin Controls (`/api/v1/admin`)

| Method | Endpoint | Description | Auth | Roles | Request Body / Parameters |
|--------|----------|-------------|------|-------|---------------------------|
| `GET` | `/users` | Get list of all registered users with audit logs | JWT | ADMIN | Query parameters: `?role=PATIENT&limit=25` |
| `PUT` | `/users/:id/status` | Toggle user status (suspension/activation) | JWT | ADMIN | `{ status: "ACTIVE" \| "SUSPENDED" }` |
| `GET` | `/analytics` | System usage, AI usage counters, error rates | JWT | ADMIN | None |
| `GET` | `/audit-logs` | Fetch system audit logging history | JWT | ADMIN | None |
