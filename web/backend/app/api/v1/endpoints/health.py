from fastapi import APIRouter

from app.core.config import settings


router = APIRouter(tags=["Health"])


@router.get("/health")
async def health_check():
    return {
        "project": settings.APP_NAME,
        "service": "kidsense-web-backend",
        "status": "healthy",
        "version": settings.APP_VERSION,
        "environment": settings.APP_ENV,
    }