from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import date, datetime

# System & Health
class HealthCheckResponse(BaseModel):
    status: str
    environment: str
    version: str
    timestamp: datetime

# AUTHENTICATION SCHEMAS
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str
    role: str = Field("student", description="student | staff | institution_admin | platform_admin")
    university_domain: Optional[str] = "state.edu"
    major: Optional[str] = None
    academic_year: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int = 1800
    user: "UserResponse"

class RefreshTokenRequest(BaseModel):
    refresh_token: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8)

class VerifyEmailRequest(BaseModel):
    token: str

class UserResponse(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    university_id: Optional[str] = None
    is_verified: bool = False
    is_active: bool = True

# STUDENT DASHBOARD SCHEMAS
class Bill(BaseModel):
    id: str
    name: str
    amount: float
    due_date: date
    is_paid: bool = False

class FinancialGoal(BaseModel):
    id: str
    title: str
    target_amount: float
    current_amount: float
    deadline: date
    category: str

class NotificationAlert(BaseModel):
    id: str
    title: str
    message: str
    type: str
    created_at: datetime
    is_read: bool = False

class AIChatHistoryItem(BaseModel):
    id: str
    question: str
    answer: str
    timestamp: datetime

class StudentProfile(BaseModel):
    id: str
    full_name: str
    email: str
    major: str
    academic_year: str
    university_name: str = "State University"
    monthly_income: float
    monthly_expenses: float
    financial_aid_total: float
    savings_goal: float
    current_savings: float
    financial_success_score: int
    upcoming_bills: List[Bill]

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
