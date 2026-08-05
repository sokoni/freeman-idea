from fastapi import APIRouter
from typing import List
from datetime import date
from app.schemas import Scholarship, CampusResource

router = APIRouter(prefix="/opportunities", tags=["Opportunities & Resources"])

@router.get("/scholarships", response_model=List[Scholarship])
async def get_scholarships():
    """Retrieve personalized matched scholarships for the student."""
    return [
        Scholarship(
            id="sch_1",
            title="Women in STEM Excellence Scholarship",
            provider="National Science Foundation",
            award_amount=2500.00,
            deadline=date(2026, 8, 30),
            match_rate=98,
            description="Merit grant for undergraduate STEM leaders in Computer Science."
        ),
        Scholarship(
            id="sch_2",
            title="Dean's Academic Leadership Award",
            provider="State University Alumni Fund",
            award_amount=3000.00,
            deadline=date(2026, 9, 15),
            match_rate=94,
            description="Awarded to juniors with strong academic performance and campus involvement."
        ),
        Scholarship(
            id="sch_3",
            title="Completion Emergency Micro-grant",
            provider="Higher Ed Completion Fund",
            award_amount=750.00,
            deadline=date(2026, 12, 31),
            match_rate=99,
            description="Rapid emergency grant for unexpected housing or transportation bottlenecks."
        )
    ]

@router.get("/campus-resources", response_model=List[CampusResource])
async def get_campus_resources():
    """Retrieve institutional support resources."""
    return [
        CampusResource(
            id="res_1",
            name="Campus Food Pantry",
            category="Nutrition Support",
            location="Student Center Rm 102",
            contact_email="pantry@state.edu",
            description="Free confidential groceries and meal vouchers for enrolled students."
        ),
        CampusResource(
            id="res_2",
            name="Emergency Housing Support",
            category="Housing Assistance",
            location="Bursar & Housing Office",
            contact_email="housing-aid@state.edu",
            description="Short-term emergency housing grants and off-campus rent assistance."
        ),
        CampusResource(
            id="res_3",
            name="Transportation Assistance",
            category="Transit Support",
            location="Campus Safety Office",
            contact_email="transit@state.edu",
            description="Subsidized monthly bus passes and emergency vehicle repair vouchers."
        )
    ]
