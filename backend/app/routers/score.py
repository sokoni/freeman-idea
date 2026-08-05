from fastapi import APIRouter, HTTPException, Depends, status
from typing import Dict, Any
from app.services.scoring_engine import scoring_engine
from app.auth.dependencies import require_roles, UserResponse

router = APIRouter(tags=["Pathway Score Engine"])

@router.get("/students/{student_id}/pathway-score")
async def get_student_pathway_score(student_id: str):
    """
    Compute and return algorithmic Pathway Score, Category Scores,
    Improvement Suggestions, Recommendations, and Historical Progress Tracking.
    """
    # Student financial data input to scoring engine
    income = 2450.00
    expenses = 1820.00
    savings_goal = 1500.00
    current_savings = 1140.00
    unfunded_debt = 200.00
    financial_aid = 3500.00

    score_result = scoring_engine.calculate_score(
        income=income,
        expenses=expenses,
        savings_goal=savings_goal,
        current_savings=current_savings,
        unfunded_debt=unfunded_debt,
        financial_aid=financial_aid
    )
    return score_result

@router.get("/score/config")
async def get_scoring_engine_config():
    """Retrieve active Admin Scoring Engine weights and thresholds."""
    return scoring_engine.config

@router.put("/score/config")
async def update_scoring_engine_config(
    new_config: Dict[str, Any],
    current_user: UserResponse = Depends(require_roles(["institution_admin", "platform_admin"]))
):
    """
    Admin Dashboard Endpoint: Update configurable scoring weights & thresholds.
    Protected: Requires role 'institution_admin' or 'platform_admin'.
    """
    scoring_engine.update_config(new_config)
    return {
        "message": "Scoring engine weights updated successfully",
        "updated_by": current_user.email,
        "config": scoring_engine.config
    }
