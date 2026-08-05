from fastapi import APIRouter, HTTPException
from app.schemas import StudentProfile

router = APIRouter(prefix="/students", tags=["Students"])

# Mock production profile data
MOCK_STUDENTS = {
    "std_101": StudentProfile(
        id="std_101",
        full_name="Jordan Davis",
        email="jordan.davis@state.edu",
        major="Computer Science",
        academic_year="Junior",
        monthly_income=2450.00,
        monthly_expenses=1820.00,
        financial_aid_total=3500.00,
        savings_goal=1500.00,
        current_savings=1140.00,
        financial_success_score=84
    )
}

@router.get("/{student_id}/profile", response_model=StudentProfile)
async def get_student_profile(student_id: str):
    """Retrieve student financial success profile by ID."""
    if student_id not in MOCK_STUDENTS:
        # Fallback default student profile
        return MOCK_STUDENTS["std_101"]
    return MOCK_STUDENTS[student_id]
