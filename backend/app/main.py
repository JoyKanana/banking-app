from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .controls import router as controls_router
from .db import Base, SessionLocal, engine, settings
from .models import Account
from .routes import demo_user, router
from .international import router as international_router


def seed_demo_data() -> None:
    if not settings.demo_mode:
        return

    with SessionLocal() as db:
        user = demo_user(db)
        existing = db.query(Account).filter(Account.user_id == user.id).count()
        if existing:
            return

        db.add_all(
            [
                Account(
                    user_id=user.id,
                    name="Personal",
                    kind="personal",
                    currency="KES",
                    available_minor=41150000,
                ),
                Account(
                    user_id=user.id,
                    name="Savings",
                    kind="personal",
                    currency="KES",
                    available_minor=59000000,
                ),
                Account(
                    user_id=user.id,
                    name="Creator",
                    kind="creator",
                    currency="KES",
                    available_minor=42059000,
                    reserved_minor=20000000,
                ),
            ]
        )
        db.commit()


@asynccontextmanager
async def lifespan(_: FastAPI):
    Base.metadata.create_all(bind=engine)
    seed_demo_data()
    yield


app = FastAPI(
    title="Project Relay API",
    version="0.1.0",
    description="Privacy-first money, identity, wishlist, and creator-work APIs.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(international_router)
app.include_router(controls_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "relay-api"}
