# Production Deployment Guide

This document contains step-by-step instructions to deploy **SymptoCare AI Pro** in a production environment using Docker and Nginx.

---

## 1. Production Network Topology

The production architecture runs inside isolated Docker container volumes, proxying traffic through Nginx:

```
                  [ HTTPS Client Traffic: Port 80 ]
                                 |
                                 v
                     +-----------------------+
                     |   Nginx Reverse Proxy |
                     +-----------------------+
                       /                   \
         / (static files & routes)          \ /api/v1 (API paths)
                     v                       v
            +------------------+     +------------------+
            | NextJS Frontend  |     |  Express Backend |
            |   (Port 3000)    |     |   (Port 5000)    |
            +------------------+     +------------------+
                                               |
                                               v
                                     +------------------+
                                     |  PostgreSQL 16   |
                                     |   (Port 5432)    |
                                     +------------------+
```

---

## 2. Setting Up Environment Variables

Create a production environment file at `/backend/.env` with strong secret keys:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:SymptoCare AI_secure_password_prod@postgres:5432/SymptoCare AI_pro_db_prod?schema=public
JWT_ACCESS_SECRET=long_secure_access_token_encryption_key_string
JWT_REFRESH_SECRET=long_secure_refresh_token_encryption_key_string
NODE_ENV=production
```

---

## 3. Starting the Production Stack

Execute this orchestrator build command in the root repository folder:

```bash
# 1. Build and boot all containers asynchronously
docker compose -f docker-compose.prod.yml up --build -d

# 2. Check orchestration states
docker compose -f docker-compose.prod.yml ps
```

---

## 4. Run Migrations & Database Seeds inside Container

Once the PostgreSQL container is listening, trigger Prisma to push schemas and run seeds inside the API runtime environment:

```bash
# 1. Sync schemas constraints
docker exec -it SymptoCare AI_backend_prod npx prisma db push

# 2. Run seed script (Creates admin, doctor, patient default login credentials)
docker exec -it SymptoCare AI_backend_prod npx prisma db seed
```

The application is now fully deployed and serving requests on port 80!
* Frontend Panel: `http://localhost/`
* API Gateway: `http://localhost/api/v1/`
* Static Uploads alias: `http://localhost/uploads/`
