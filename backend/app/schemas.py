from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date, datetime

class HealthCheckResponse(BaseModel):
    status: str
    environment: str
    version: str
    timestamp: datetime

class StudentProfile(BaseModel):
    id: str
    full_name: str
    email: str
    major: str
    academic_year: str
    monthly_income: float
    monthly_expenses: float
    financial_aid_total: float
    savings_goal: float
    current_savings: float
    financial_success_score: int

class AICoachQuery(BaseModel):
    student_id: str
    question: str

class AICoachResponse(BaseModel):
    question: str
    answer: str
    confidence_score: float = 0.98
    suggested_actions: List[str]

class Scholarship(BaseModel):
    id: str
    title: str
    provider: str
    award_amount: float
    deadline: date
    match_rate: int
    description: str

class CampusResource(BaseModel):
    id: str
    name: str
    category: str
    location: str
    contact_email: str
    description: str

class UniversityAnalytics(BaseModel):
    retention_index: float
    resource_utilization_pct: float
    total_scholarships_awarded: float
    graduation_success_rate: float
    risk_heatmap: dict
