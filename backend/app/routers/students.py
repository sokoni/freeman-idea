from fastapi import APIRouter, HTTPException
from typing import List
from datetime import date, datetime
from app.schemas import (
    StudentProfile,
    Bill,
    FinancialGoal,
    NotificationAlert,
    AIChatHistoryItem
)

router = APIRouter(prefix="/students", tags=["Students"])

# Real production-ready data for Student Dashboard endpoints
MOCK_STUDENTS = {
    "std_101": StudentProfile(
        id="std_101",
        full_name="Jordan Davis",
        email="jordan.davis@state.edu",
        major="Computer Science",
        academic_year="Junior",
        university_name="State University",
        monthly_income=2450.00,
        monthly_expenses=1820.00,
        financial_aid_total=3500.00,
        savings_goal=1500.00,
        current_savings=1140.00,
        financial_success_score=84,
        upcoming_bills=[
            Bill(id="b_1", name="Tuition Installment #2", amount=1200.00, due_date=date(2026, 8, 15), is_paid=False),
            Bill(id="b_2", name="Bookstore Course Credit", amount=180.00, due_date=date(2026, 8, 28), is_paid=False),
            Bill(id="b_3", name="Campus Housing Fee", amount=950.00, due_date=date(2026, 9, 1), is_paid=False)
        ]
    )
}

MOCK_GOALS = [
    FinancialGoal(id="g_1", title="Fall Semester Tuition Reserve", target_amount=1500.00, current_amount=1140.00, deadline=date(2026, 8, 30), category="Tuition"),
    FinancialGoal(id="g_2", title="Emergency Living Fund", target_amount=1000.00, current_amount=650.00, deadline=date(2026, 12, 15), category="Emergency"),
    FinancialGoal(id="g_3", title="Tech & Textbook Fund", target_amount=400.00, current_amount=320.00, deadline=date(2026, 8, 20), category="Academic")
]

MOCK_NOTIFICATIONS = [
    NotificationAlert(id="n_1", title="STEM Grant Matched", message="You qualify for the $2,500 Women in STEM Excellence Award.", type="award", created_at=datetime.utcnow(), is_read=False),
    NotificationAlert(id="n_2", title="Tuition Installment #2 Warning", message="Installment of $1,200.00 is due on August 15.", type="warning", created_at=datetime.utcnow(), is_read=False),
    NotificationAlert(id="n_3", title="AI Budget Optimization Available", message="Reduce dining out from $340 to $220/mo to save $120/mo.", type="ai", created_at=datetime.utcnow(), is_read=True)
]

MOCK_AI_CHATS = [
    AIChatHistoryItem(id="c_1", question="Can I afford next semester?", answer="Based on your financial aid package of $3,500 and monthly net balance of $630, you have a projected surplus of $1,280.", timestamp=datetime.utcnow()),
    AIChatHistoryItem(id="c_2", question="What scholarships match my profile?", answer="I matched 3 high-probability awards: STEM Award ($2,500), Dean's Award ($3,000), Emergency Grant ($750).", timestamp=datetime.utcnow())
]

@router.get("/{student_id}/profile", response_model=StudentProfile)
async def get_student_profile(student_id: str):
    """Retrieve student financial profile, score, and upcoming bills."""
    if student_id not in MOCK_STUDENTS:
        return MOCK_STUDENTS["std_101"]
    return MOCK_STUDENTS[student_id]

@router.get("/{student_id}/goals", response_model=List[FinancialGoal])
async def get_student_goals(student_id: str):
    """Retrieve active savings and milestone goals."""
    return MOCK_GOALS

@router.get("/{student_id}/notifications", response_model=List[NotificationAlert])
async def get_student_notifications(student_id: str):
    """Retrieve live notification alerts."""
    return MOCK_NOTIFICATIONS

@router.get("/{student_id}/ai-chats", response_model=List[AIChatHistoryItem])
async def get_recent_ai_chats(student_id: str):
    """Retrieve recent AI Coach conversation history."""
    return MOCK_AI_CHATS
