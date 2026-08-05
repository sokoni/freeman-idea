# 🎓 Pathway AI – Production SaaS Architecture

> **Tagline**: Turning Financial Challenges into Graduation Success.  
> **Vision**: An AI-powered Student Financial Success Platform providing college students with personalized financial wellness guidance while equipping higher education institutions with privacy-conscious, actionable retention insights.

---

## 🏗️ Architecture & Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion, Next-Themes |
| **Backend** | Python 3.11, FastAPI, Pydantic v2, Async SQLAlchemy, AsyncPG |
| **Database** | PostgreSQL 15, SQL DDL schema with indexing & seed data |
| **Containers** | Docker, Docker Compose |
| **Security & Privacy** | FERPA compliant aggregated insights, Dark/Light mode theme switching, WCAG 2.1 AA accessible UI |

---

## 📂 Repository Layout

```
.
├── frontend/             # Next.js 15 React TypeScript Web App
├── backend/              # FastAPI Python REST API Service
├── database/             # PostgreSQL DDL Schemas & Production Seed Scripts
├── docs/                 # Architecture & Open API Specifications
├── docker-compose.yml    # Multi-container orchestration
├── .env.example          # Environment variables template
└── README.md             # Developer setup guide
```

---

## 🚀 Quickstart & Setup Guide

### Option 1: Run with Docker Compose (Recommended)

1. **Clone & Setup Environment**:
   ```bash
   git checkout test
   cp .env.example .env
   ```

2. **Launch All Services**:
   ```bash
   docker-compose up --build
   ```

3. **Access Services**:
   - **Frontend App**: `http://localhost:3000`
   - **FastAPI REST API Docs**: `http://localhost:8000/docs`
   - **PostgreSQL Database**: `localhost:5432`

---

### Option 2: Local Development

#### 1. Backend (FastAPI)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### 2. Frontend (Next.js 15)
```bash
cd frontend
npm install
npm run dev
```

---

## 🧪 Git Workflow & Branching Policy

- **Current Active Branch**: `test` ([https://github.com/sokoni/freeman-idea/tree/test](https://github.com/sokoni/freeman-idea/tree/test))
- All feature additions and pull requests are pushed **exclusively to the `test` branch**.
