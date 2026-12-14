from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.v1.router import api_router


app = FastAPI(
    title=f"{settings.APP_NAME} API",
    description=(
        "Multimodal AI-powered realtime "
        "monitoring and alert system."
    ),
    version=settings.APP_VERSION,
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API Router
app.include_router(
    api_router,
    prefix=settings.API_V1_PREFIX,
)


@app.get("/", tags=["Root"])
async def root():
    return {
        "project": settings.APP_NAME,
        "module": "Website Realtime",
        "status": "running",
        "version": settings.APP_VERSION,
        "documentation": "/docs",
    }