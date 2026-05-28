from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.config import settings
from app.core.database import engine, Base
from app.api.routes import players, classes, leaderboard, quests, spotify


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create tables (use alembic in production)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown
    await engine.dispose()


app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for Resonance — Music-Driven Action RPG",
    version="0.1.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(players.router, prefix="/api/players", tags=["Players"])
app.include_router(classes.router, prefix="/api/classes", tags=["Classes"])
app.include_router(leaderboard.router, prefix="/api/leaderboard", tags=["Leaderboard"])
app.include_router(quests.router, prefix="/api/quests", tags=["Quests"])
app.include_router(spotify.router, prefix="/api/spotify", tags=["Spotify"])


@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "0.1.0", "service": settings.APP_NAME}
