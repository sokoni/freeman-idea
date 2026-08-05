from fastapi import APIRouter
from app.schemas import AICoachQuery, AICoachResponse

router = APIRouter(prefix="/ai-coach", tags=["AI Coach"])

KNOWLEDGE_BASE = {
    "Can I afford next semester?": AICoachResponse(
        question="Can I afford next semester?",
        answer="Based on your financial aid package of $3,500 and monthly net balance of $630, you have a projected surplus of $1,280 for Fall 2026. You are fully on track for tuition installment #2!",
        confidence_score=0.98,
        suggested_actions=["Apply for STEM Grant", "Confirm Bursar Installment Plan"]
    ),
    "What scholarships match my profile?": AICoachResponse(
        question="What scholarships match my profile?",
        answer="I matched 3 high-probability awards: 1) Women in STEM Award ($2,500), 2) Dean's Leadership Award ($3,000), 3) Emergency Completion Grant ($750). Total potential: $6,250.",
        confidence_score=0.96,
        suggested_actions=["Apply for STEM Award", "Draft Personal Statement"]
    ),
    "Where can I find emergency assistance?": AICoachResponse(
        question="Where can I find emergency assistance?",
        answer="Your campus provides 3 active emergency resources: Campus Food Pantry (Student Center Rm 102), Emergency Housing Support, and Transit Vouchers.",
        confidence_score=0.99,
        suggested_actions=["Contact Pantry Coordinator", "Claim Bus Pass"]
    )
}

@router.post("/query", response_model=AICoachResponse)
async def query_ai_coach(query: AICoachQuery):
    """Query the AI Financial Wellness Coach."""
    q_str = query.question.strip()
    if q_str in KNOWLEDGE_BASE:
        return KNOWLEDGE_BASE[q_str]
    
    return AICoachResponse(
        question=q_str,
        answer=f"I've analyzed your question regarding '{q_str}'. Based on your $84/100 Financial Success Score and active term aid, you are in good standing. I recommend checking matched scholarships or scheduling a financial wellness consultation.",
        confidence_score=0.94,
        suggested_actions=["Review Opportunities Tab", "Book Financial Wellness Session"]
    )
