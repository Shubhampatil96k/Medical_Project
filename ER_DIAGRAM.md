# Entity Relationship Diagram (ERD)

This document visualizes the database relations of **SymptoCare AI Pro** using Mermaid.

```mermaid
erDiagram
    User ||--o| Patient : "has profile"
    User ||--o| Doctor : "has profile"
    User ||--o{ Notification : "receives"
    User ||--o{ AuditLog : "triggers"
    User ||--o| Settings : "manages"
    User ||--o{ RefreshToken : "owns sessions"
    User ||--o{ FileUpload : "uploads"

    Patient ||--o{ Appointment : "books"
    Patient ||--o{ ChatSession : "participates in"
    Patient ||--o{ MedicalReport : "uploads"
    Patient ||--o{ Prescription : "receives"
    Patient ||--o{ HealthMetric : "records"
    Patient ||--o{ SymptomCheck : "runs"
    Patient ||--o{ DiseasePrediction : "submits"
    Patient ||--o{ DoctorNote : "has history of"

    Doctor ||--o{ Appointment : "accepts/conducts"
    Doctor ||--o{ Prescription : "prescribes"
    Doctor ||--o{ DoctorNote : "writes"

    Appointment ||--o{ Prescription : "contains"
    Appointment ||--o{ DoctorNote : "associated with"
    ChatSession ||--o{ ChatMessage : "contains"
```

## Detailed Schema Definitions

### 1. `users` (User Account)
* `id` (UUID, PK)
* `email` (String, Unique)
* `passwordHash` (String)
* `firstName` (String)
* `lastName` (String)
* `role` (Enum: PATIENT, DOCTOR, ADMIN)
* `phone` (String, Optional)
* `status` (String: ACTIVE, SUSPENDED, DEACTIVATED)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 2. `refresh_tokens` (Auth Session Tokens)
* `id` (UUID, PK)
* `token` (String, Unique)
* `userId` (UUID, FK -> users.id, Cascade)
* `expiresAt` (DateTime)
* `createdAt` (DateTime)
* `revokedAt` (DateTime, Optional)

### 3. `file_uploads` (User Upload Metadata)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, Cascade)
* `fileName` (String)
* `filePath` (String)
* `fileSize` (Int)
* `mimeType` (String)
* `purpose` (String)
* `createdAt` (DateTime)

### 4. `patients` (Patient Specific Data)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, Cascade)
* `dateOfBirth` (DateTime, Optional)
* `gender` (String, Optional)
* `bloodType` (String, Optional)
* `height` (Float, Optional)
* `weight` (Float, Optional)
* `emergencyContact` (String, Optional)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 5. `doctors` (Doctor Profile)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, Cascade)
* `specialization` (String)
* `licenseNumber` (String, Unique)
* `consultationFee` (Float)
* `rating` (Float, Default 5.0)
* `availability` (JSON)
* `bio` (Text, Optional)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 6. `appointments` (Patient-Doctor Slots)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `doctorId` (UUID, FK -> doctors.id, Cascade)
* `dateTime` (DateTime)
* `status` (Enum: PENDING, APPROVED, REJECTED, COMPLETED)
* `reason` (String)
* `notes` (Text, Optional)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 7. `doctor_notes` (Clinical Notes)
* `id` (UUID, PK)
* `appointmentId` (UUID, FK -> appointments.id, SetNull, Optional)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `doctorId` (UUID, FK -> doctors.id, Cascade)
* `note` (Text)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 8. `chat_sessions` (AI Chat Sessions)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `title` (String)
* `isPinned` (Boolean, Default false)
* `createdAt` (DateTime)
* `updatedAt` (DateTime)

### 9. `chat_messages` (Messages inside Chat Session)
* `id` (UUID, PK)
* `sessionId` (UUID, FK -> chat_sessions.id, Cascade)
* `sender` (Enum: PATIENT, DOCTOR, ASSISTANT)
* `message` (Text)
* `createdAt` (DateTime)

### 10. `medical_reports` (Uploaded Lab Reports & OCR Data)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `fileUrl` (String)
* `fileName` (String)
* `fileType` (String)
* `extractedData` (JSON, Optional)
* `summary` (Text, Optional)
* `abnormalFindings` (Text, Optional)
* `analyzedAt` (DateTime)

### 11. `prescriptions` (Doctor's Medication Plan)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `doctorId` (UUID, FK -> doctors.id, Cascade)
* `appointmentId` (UUID, FK -> appointments.id, SetNull, Optional)
* `medications` (JSON)
* `instructions` (Text, Optional)
* `dateIssued` (DateTime)
* `status` (String: ACTIVE, COMPLETED, DISCONTINUED)

### 12. `notifications` (User alerts)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, Cascade)
* `title` (String)
* `message` (String)
* `type` (Enum: APPOINTMENT, MEDICINE, SUGGESTION, ALERT)
* `isRead` (Boolean)
* `createdAt` (DateTime)

### 13. `health_metrics` (Patient Stats over time)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `bmi` (Float)
* `bloodPressureSystolic` (Int)
* `bloodPressureDiastolic` (Int)
* `heartRate` (Int)
* `oxygenLevel` (Int)
* `sleepHours` (Float)
* `lifestyleScore` (Int)
* `activityScore` (Int)
* `sleepScore` (Int)
* `bmiScore` (Int)
* `overallHealthScore` (Int)
* `recordedAt` (DateTime)

### 14. `symptom_checks` (Symptom Checker Sessions)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `symptoms` (JSON)
* `predictedConditions` (JSON)
* `riskLevel` (String: LOW, MEDIUM, HIGH, CRITICAL)
* `confidenceScore` (Float)
* `recommendations` (Text)
* `checkedAt` (DateTime)

### 15. `disease_predictions` (Engine Predictions)
* `id` (UUID, PK)
* `patientId` (UUID, FK -> patients.id, Cascade)
* `age` (Int)
* `weight` (Float)
* `height` (Float)
* `systolicBP` (Int)
* `diastolicBP` (Int)
* `symptoms` (JSON)
* `diabetesRisk` (Float)
* `heartDiseaseRisk` (Float)
* `hypertensionRisk` (Float)
* `obesityRisk` (Float)
* `overallRiskLevel` (String)
* `recommendations` (Text)
* `predictedAt` (DateTime)

### 16. `audit_logs` (Security Logs)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, SetNull, Optional)
* `action` (String)
* `ipAddress` (String, Optional)
* `userAgent` (String, Optional)
* `details` (JSON, Optional)
* `timestamp` (DateTime)

### 17. `settings` (User UI Preferences)
* `id` (UUID, PK)
* `userId` (UUID, FK -> users.id, Cascade)
* `theme` (String)
* `language` (String)
* `emailNotifications` (Boolean)
* `pushNotifications` (Boolean)
* `smsNotifications` (Boolean)
* `updatedAt` (DateTime)
