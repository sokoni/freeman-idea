# Pathway AI – Enterprise Architecture Specification

## Executive Overview
**Pathway AI** is an AI-powered Student Financial Success Platform designed for higher education institutions. It serves as an **intelligent orchestration layer** that integrates with existing campus software (SIS, Financial Aid, Bursar, LMS, Career Services) to deliver personalized financial guidance to college students while providing university leadership with privacy-conscious, aggregated retention analytics.

---

## 🏗️ System Architecture

```
                               ┌──────────────────────────────────────────────┐
                               │               NEXT.JS 15 FRONTEND            │
                               │  - React 19, TypeScript, Tailwind CSS         │
                               │  - Framer Motion, Lucide Icons, Next-Themes  │
                               │  - WCAG 2.1 AA Compliant Responsive UI       │
                               └──────────────────────┬───────────────────────┘
                                                      │ REST / JSON (HTTPS)
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │               FASTAPI BACKEND                │
                               │  - Python 3.11, Pydantic v2                  │
                               │  - Async SQLAlchemy 2.0 ORM                   │
                               │  - Modular Router Architecture                │
                               │  - CORS & Rate Limiting Middleware            │
                               └──────────────────────┬───────────────────────┘
                                                      │ Async Database Pool (AsyncPG)
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │             POSTGRESQL DATABASE              │
                               │  - Relational Schema with Indexing           │
                               │  - FERPA-Compliant Data Partitioning         │
                               │  - Transaction & Audit Log Triggers          │
                               └──────────────────────────────────────────────┘
```

---

## 🔒 Security & Privacy Compliance

1. **FERPA Alignment**: Institutional staff dashboards display strictly **aggregated, anonymized data**. Individual student data is never exposed without explicit institutional permissions.
2. **Data Encryption**: All data in transit is encrypted using TLS 1.3. Sensitive fields at rest are encrypted via AES-256.
3. **Authentication**: Supports Single Sign-On (SSO) via SAML 2.0 / OAuth 2.0 with JWT access token verification.

---

## 📂 Directory Layout

```
freeman-idea/
├── docs/
│   ├── ARCHITECTURE.md
│   └── API_SPECIFICATION.md
├── database/
│   ├── schema.sql
│   └── seed.sql
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── main.py
│   │   └── schemas.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── package.json
│   ├── tailwind.config.ts
│   └── tsconfig.json
├── docker-compose.yml
├── .env.example
└── README.md
```
