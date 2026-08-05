# Pathway AI – REST API Specification (v1.0)

All REST endpoints are prefixed with `/api/v1`. Responses are formatted in standard JSON (`application/json`).

---

## 1. Health & System
- **GET `/api/v1/health`**
  - **Description**: Returns system status, DB connectivity, and API version.
  - **Response (200)**:
    ```json
    {
      "status": "healthy",
      "environment": "production",
      "version": "1.0.0",
      "timestamp": "2026-08-05T01:12:00Z"
    }
    ```

---

## 2. Student Financial Wellness
- **GET `/api/v1/students/{student_id}/profile`**
  - **Description**: Fetch student profile, financial aid package, income, expenses, and calculated Financial Success Score.
- **GET `/api/v1/students/{student_id}/budget`**
  - **Description**: Fetch student monthly cash flow summary, category breakdowns, and AI budget optimization tips.

---

## 3. AI Financial Coach
- **POST `/api/v1/ai-coach/query`**
  - **Description**: Submit a financial, scholarship, or campus resource question to the AI Financial Coach.
  - **Request Body**:
    ```json
    {
      "student_id": "std_101",
      "question": "Can I afford next semester?"
    }
    ```
  - **Response (200)**:
    ```json
    {
      "question": "Can I afford next semester?",
      "answer": "Based on your financial aid package of $3,500 and monthly net balance of $630, you have a projected surplus...",
      "confidence_score": 0.98,
      "suggested_actions": ["Apply for STEM Grant", "Schedule Bursar Consultation"]
    }
    ```

---

## 4. Opportunities & Resources
- **GET `/api/v1/opportunities/scholarships`**
  - **Description**: List matched scholarships with match percentage, award amounts, and deadline filters.
- **GET `/api/v1/opportunities/campus-resources`**
  - **Description**: Fetch institutional support programs (Food Pantry, Housing, Transit Vouchers, Mental Health).

---

## 5. University Analytics (Institutional Staff)
- **GET `/api/v1/universities/{university_id}/analytics`**
  - **Description**: Returns aggregated, privacy-conscious institutional retention trends, resource utilization rates, and financial risk heatmaps.
