# API Documentation (v1)

This document contains standard REST API payload schemas, parameter parameters, and authorization constraints for **SymptoCare AI Pro**.

---

## 1. Authentication (`/api/v1/auth`)

### `POST /register`
* **Auth**: None
* **Request Body**:
  ```json
  {
    "email": "patient@gmail.com",
    "password": "securepassword123",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+15551234567",
    "role": "PATIENT" 
  }
  ```
  *(Note: Doctors must provide `licenseNumber` and `specialization` if role is DOCTOR)*
* **Response (21 Created)**:
  ```json
  {
    "message": "Account registered successfully.",
    "user": { "id": "uuid-string", "email": "patient@gmail.com", "role": "PATIENT" }
  }
  ```

### `POST /login`
* **Auth**: None (Rate limited: Max 10 requests per 5 minutes per IP)
* **Request Body**:
  ```json
  {
    "email": "patient@gmail.com",
    "password": "securepassword123"
  }
  ```
* **Response (200 OK)**:
  ```json
  {
    "message": "Login successful",
    "accessToken": "jwt-access-token-string",
    "refreshToken": "jwt-refresh-token-string",
    "user": { "id": "uuid-string", "email": "patient@gmail.com", "role": "PATIENT" }
  }
  ```
  *Cookie `refreshToken` set with httpOnly, secure, sameSite=strict.*

---

## 2. Vitals & Metrics (`/api/v1/patients`)

### `POST /metrics`
* **Auth**: JWT (Patient role only)
* **Request Body**:
  ```json
  {
    "systolicBP": 122,
    "diastolicBP": 82,
    "heartRate": 75,
    "oxygenLevel": 98,
    "sleepHours": 7.5,
    "weight": 70,
    "height": 172
  }
  ```
* **Response (201 Created)**:
  ```json
  {
    "message": "Health indicators logged successfully.",
    "metric": {
      "id": "metric-uuid",
      "bmi": 23.7,
      "overallHealthScore": 85,
      "recordedAt": "iso-timestamp"
    }
  }
  ```

---

## 3. Scheduling Bookings (`/api/v1/appointments`)

### `POST /`
* **Auth**: JWT (Patient role only)
* **Request Body**:
  ```json
  {
    "doctorId": "doctor-uuid-string",
    "dateTime": "2026-06-15T10:00:00.000Z",
    "reason": "Consultation for high fasting glucose."
  }
  ```
* **Response (201 Created)**:
  ```json
  {
    "message": "Appointment requested successfully.",
    "appointment": { "id": "appointment-uuid", "status": "PENDING" }
  }
  ```

### `PUT /:id/status`
* **Auth**: JWT (Doctor or Admin role only)
* **Request Body**:
  ```json
  {
    "status": "APPROVED",
    "notes": "Appointment approved. Keep fasting for 12 hours prior."
  }
  ```
* **Response (200 OK)**:
  ```json
  {
    "message": "Appointment status updated to APPROVED.",
    "appointment": { "id": "appointment-uuid", "status": "APPROVED" }
  }
  ```

---

## 4. AI Inference Core (`/api/v1/ai`)

### `POST /symptom-check`
* **Auth**: JWT (Patient only)
* **Request Body**:
  ```json
  {
    "symptoms": ["chest pain", "cough"]
  }
  ```
* **Response (200 OK)**:
  ```json
  {
    "diagnosis": {
      "conditions": [
        { "condition": "Acute Coronary Syndrome", "confidence": 0.85, "severity": "CRITICAL" }
      ],
      "riskLevel": "CRITICAL",
      "confidenceScore": 0.85,
      "recommendations": "🚨 ESCALATION RULE: Seek immediate emergency care."
    }
  }
  ```
