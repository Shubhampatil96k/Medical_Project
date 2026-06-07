# System Architecture & AI Core Layout

This document provides a deep architectural walkthrough of **SymptoCare AI Pro** components, detailing the AI diagnostic pipelines, data flows, and security protocols.

---

## 1. Architectural Components Map

```
  +-------------------------------------------------------------+
  |                   User Browser Client                       |
  |      (Next.js 15, AuthContext, Speech Recognition/Synthesis)|
  +-------------------------------------------------------------+
                                 |  HTTPS / SSE / WebSpeech
                                 v
  +-------------------------------------------------------------+
  |                       Nginx Proxy                           |
  |              (Host Port 80 routing proxy rules)             |
  +-------------------------------------------------------------+
            | /                               | /api/v1
            v                                 v
  +-------------------+             +---------------------------+
  | NextJS Container  |             |  Express Backend API      |
  | (Port 3000 build) |             |  (Port 5000 controller)   |
  +-------------------+             +---------------------------+
                                                  |
                                                  | Prisma Client
                                                  v
                                    +---------------------------+
                                    |    PostgreSQL Database    |
                                    |  (Port 5432 data schema)  |
                                    +---------------------------+
```

---

## 2. AI Layer & Medical Knowledge Base

### A. Symptom Check NLP Core
The Symptom Checker uses an in-memory Clinical Knowledge dictionary containing maps of symptoms, expected condition matches, typical confidence ratios, and care priorities:
* **Critical Emergencies**: If symptoms include keywords matching cardiac, cerebrovascular (stroke), hemorrhages, suffocations, or syncopes, the system triggers the **Safety Escalation Pipeline** (Lowers scores, raises risk levels to `CRITICAL`, and yields emergency advice banners).
* **Common Chronic Conditions**: Matches respiratory viral panels, tensions migraines, fatigue factors.

### B. Disease Risk Calculations
Predicts Diabetes, cardiovascular, hypertension, and obesity risk factors by processing:
* **BMI Weight/Height Metrics**: Triggers obesity metrics scores.
* **Systolic & Diastolic BP Signs**: Hypertensive indicators.
* **Age Coeffs**: Heart and diabetic risks calculations.

### C. Clinical Report OCR Analysis (Tesseract.js / Azure OCR Design)
For medical image/PDF value extraction:
1. **Client-Side Extraction**: Integrated client-side OCR via **Tesseract.js** library which runs within browser threads, extracts textual raw elements, and posts results.
2. **Backend Parsing**: The report parser analyzes the string parameters using regex models matching keys (e.g. Hemoglobin, Fasting Glucose, Lipid profiles) and marks abnormal limits.
3. **Save & Notify**: Writes entries into `medical_reports` table and dispatches suggestions notifications.

---

## 3. Medical Safety & Escalation Rules

To ensure clinical safety, the system implements a strict safety framework:

```
[User Text Input] ---> [Regex emergency scans]
                             |
                             +---> Match? Yes ---> [Inject CRITICAL banner & emergency guidance]
                             |
                             +---> Match? No  ---> [Run regular NLP diagnosis conditions matches]
```

* **Escalation Rules**: If the risk level evaluates to `CRITICAL`, the system:
  1. Displays red alert visual warnings.
  2. Bypasses standard appointment reservation actions, recommending immediate emergency room visits instead.
  3. Displays the medical disclaimer prominently.

---

## 4. Authentication Session Security

* **Access Token Lifecycle**: Stored strictly in-memory (React context state), expires in 15 minutes.
* **Rotated Refresh Token**: Secured in `httpOnly`, `secure`, and `sameSite=strict` cookies, database matching via the `refresh_tokens` table.
* **Rotation**: Calls to `/api/v1/auth/refresh` immediately invalidate the current DB session entry and rotate fresh tokens to block session hijacking.
