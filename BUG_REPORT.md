# Bug Report - SymptoCare AI Pro

This log details the codebase bugs identified during static audits and runtime simulations, their severities, and their corresponding code-level resolutions.

---

## Resolved Codebase Bugs

### Bug ID: BUG-01 - Missing Medical Report Analyzer Method
- **Severity**: HIGH (Blocker for Report Scans)
- **Path**: `backend/src/services/ai.ts` -> `AIService`
- **Resolution**: Implemented the static `analyzeMedicalReport` method, simulating a high-fidelity lab report scan.

### Bug ID: BUG-02 - Frontend PlatformAnalytics Metrics Mismatch
- **Severity**: HIGH (TypeScript Compile Blocker)
- **Path**: `frontend/src/services/admin.ts`
- **Resolution**: Modified the `PlatformAnalytics` type definition to match the backend Node.js performance payload.

### Bug ID: BUG-03 - Chat Sessions Query Argument Mismatch
- **Severity**: HIGH (TypeScript Compile Blocker)
- **Path**: `frontend/src/services/ai.ts`
- **Resolution**: Updated `getSessions(search?: string)` to accept search params.

### Bug ID: BUG-04 - Express Request Cookies Typing Mismatch
- **Severity**: MEDIUM (TypeScript Compile Blocker)
- **Path**: `backend/src/middleware/auth.ts`
- **Resolution**: Added `cookies?: any` to the interface extension.

### Bug ID: BUG-05 - EADDRINUSE Express Port Collisions
- **Severity**: HIGH (Process Crash)
- **Path**: `backend/src/server.ts`
- **Resolution**: Added an `.on('error')` port binding handler to catch and gracefully exit processes.

### Bug ID: BUG-06 - Prisma Database Connection Lazy Checks
- **Severity**: HIGH (SQL Connection Failure)
- **Path**: `backend/src/server.ts`
- **Resolution**: Added `prisma.$connect()` checks on server startup to crash early if PostgreSQL is unreachable.

### Bug ID: BUG-07 - BMI Division by Zero RangeError
- **Severity**: HIGH (Process Crash)
- **Path**: `backend/src/controllers/patient.ts`
- **Resolution**: Implemented minimum metrics boundary constraints and checks for finite constraints, avoiding infinite division results and subsequent `.toFixed()` execution crashes.

### Bug ID: BUG-08 - Nginx SSE Stream proxy buffering
- **Severity**: MEDIUM (UX Degradation)
- **Path**: `nginx.conf`
- **Resolution**: Added `proxy_buffering off;` and `proxy_read_timeout 3600s;` under `/api/v1/` route mapping.
