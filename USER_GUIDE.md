# SymptoCare AI Pro Platform User Guide

This user guide walks you through the functionalities of the **SymptoCare AI Pro** platform for each user role: Patients, Doctors, and Administrators.

---

## 1. Patient User Guide

As a patient, your dashboard enables you to monitor your health parameters and access AI clinical tools.

### A. Logging Vitals & Monitoring Vitals
1. Navigate to `/dashboard` and click the **Log Vitals** button.
2. Enter your current parameters (Blood Pressure, Pulse, Saturation, Sleep hours, and Weight).
3. Click **Save Vitals**.
4. The dashboard widgets and **Health Score progress ring** will automatically adjust based on your values.

### B. Virtual Consultations (Chatbot)
1. Go to `/chat`.
2. Click **New Chat** to start a session.
3. Describe your symptoms.
4. *Voice Input*: Click the microphone icon to speak. The system routes commands like *"go to dashboard"* or transcribes text.
5. In case of emergency inputs (like "chest pain"), the assistant displays an red alarm alert and recommends calling emergency lines immediately.

### C. Booking Appointments
1. Navigate to `/appointments` and click **Book Appointment**.
2. Select your clinician from the dropdown list, pick a timing slot, and write the consultation reason.
3. Once requested, your appointment shows as `PENDING` until the doctor confirms it.

---

## 2. Doctor User Guide

Doctors can manage schedules, inspect records, and write notes.

### A. Confirming Schedules
1. On the `/doctor` dashboard, check the **Schedules Queue**.
2. For pending slot requests, click **Approve** or **Reject**. Click **Mark Completed** when a consultation ends.

### B. Managing Notes
1. Look at the **Patients Directory** list.
2. Click **Note Logs** on any patient to read previous consult records.
3. Click **Add Note** to write a new consultation record.

---

## 3. Administrator User Guide

Administrators monitor platform operations and user accounts.

### A. User Management
1. In the users table, search for user emails.
2. Click **Suspend** on active accounts to block access immediately, or **Activate** to restore privileges.

### B. Infrastructure Monitoring
* Review the **Platform KPI Gauges** (displays active CPU times, heap allocations in MB, and total API request counts).
* Read the **Live Security Audit Terminal** showing timestamps, client IPs, and transactional events.
