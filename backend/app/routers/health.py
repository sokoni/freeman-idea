from fastapi import APIRouter
from datetime import datetime
from app.config import settings
from app.schemas import HealthCheckResponse

router = APIRouter(prefix="/health", tags=["Health"])

@router.get("", response_model=HealthCheckResponse)
async def get_health():
    """System health check and version metadata."""
    return HealthCheckResponse(
        status="healthy",
        environment=settings.ENVIRONMENT,
        version=settings.VERSION,
        timestamp=datetime.utcnow()
    )
