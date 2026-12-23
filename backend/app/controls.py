from datetime import datetime, timezone
from typing import Literal
from uuid import uuid4

from fastapi import APIRouter
from pydantic import BaseModel, Field, field_validator

router = APIRouter(prefix="/api/v1/controls", tags=["relay controls"])

Permission = Literal[
    "View bills · contribute",
    "View goal · contribute",
    "View only · no transfers",
    "Manage circle · no personal balances",
]


class ShieldSettings(BaseModel):
    hide_balances: bool = True
    neutral_notifications: bool = True
    mask_descriptions: bool = False
    recipient_warnings: bool = True
    access_history: bool = True


class IdentitySettings(BaseModel):
    active_profile: Literal["personal", "professional"] = "professional"
    show_verification_badge: bool = True
    allow_professional_links: bool = True


class IncomeRule(BaseModel):
    id: str = Field(min_length=1, max_length=40)
    label: str = Field(min_length=1, max_length=80)
    percentage: int = Field(ge=0, le=100)


class IncomeRulesUpdate(BaseModel):
    rules: list[IncomeRule] = Field(min_length=1, max_length=10)

    @field_validator("rules")
    @classmethod
    def percentages_must_total_one_hundred(
        cls, value: list[IncomeRule]
    ) -> list[IncomeRule]:
        if sum(rule.percentage for rule in value) != 100:
            raise ValueError("Income rules must total 100 percent")
        return value


class CircleCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    purpose: str = Field(min_length=2, max_length=255)
    permission: Permission = "View bills · contribute"
    expires_at: datetime | None = None


class CircleResponse(CircleCreate):
    id: str
    members: int = 1
    created_at: datetime


@router.get("/shield", response_model=ShieldSettings)
def get_shield_settings() -> ShieldSettings:
    return ShieldSettings()


@router.put("/shield", response_model=ShieldSettings)
def update_shield_settings(payload: ShieldSettings) -> ShieldSettings:
    return payload


@router.get("/identity", response_model=IdentitySettings)
def get_identity_settings() -> IdentitySettings:
    return IdentitySettings()


@router.put("/identity", response_model=IdentitySettings)
def update_identity_settings(payload: IdentitySettings) -> IdentitySettings:
    return payload


@router.get("/rules", response_model=IncomeRulesUpdate)
def get_income_rules() -> IncomeRulesUpdate:
    return IncomeRulesUpdate(
        rules=[
            IncomeRule(id="spend", label="Everyday spending", percentage=50),
            IncomeRule(id="tax", label="Tax reserve", percentage=20),
            IncomeRule(id="savings", label="Savings", percentage=15),
            IncomeRule(id="business", label="Business expenses", percentage=10),
            IncomeRule(id="emergency", label="Emergency fund", percentage=5),
        ]
    )


@router.put("/rules", response_model=IncomeRulesUpdate)
def update_income_rules(payload: IncomeRulesUpdate) -> IncomeRulesUpdate:
    return payload


@router.get("/provenance/{account_id}")
def get_balance_provenance(account_id: str) -> dict:
    return {
        "account_id": account_id,
        "currency": "KES",
        "available_minor": 42059000,
        "pending_minor": 0,
        "reserved_minor": 20000000,
        "last_reconciled_at": "2026-11-09T00:00:00Z",
        "entries_needing_review": 3,
        "sources": [
            {"label": "Creator earnings", "amount_minor": 42059000, "status": "posted"},
            {"label": "Reserved for disputes", "amount_minor": 20000000, "status": "reserved"},
        ],
        "demo_mode": True,
    }


@router.get("/circles", response_model=list[CircleResponse])
def list_circles() -> list[CircleResponse]:
    return [
        CircleResponse(
            id="rent",
            name="Home bills",
            purpose="Rent and utilities only",
            permission="View bills · contribute",
            members=3,
            created_at=datetime(2026, 11, 9, tzinfo=timezone.utc),
        ),
        CircleResponse(
            id="studio",
            name="Studio team",
            purpose="Shared equipment goal",
            permission="View goal · contribute",
            members=4,
            expires_at=datetime(2026, 12, 31, tzinfo=timezone.utc),
            created_at=datetime(2026, 11, 9, tzinfo=timezone.utc),
        ),
    ]


@router.post("/circles", response_model=CircleResponse, status_code=201)
def create_circle(payload: CircleCreate) -> CircleResponse:
    return CircleResponse(
        id=str(uuid4()),
        name=payload.name,
        purpose=payload.purpose,
        permission=payload.permission,
        expires_at=payload.expires_at,
        created_at=datetime.now(timezone.utc),
    )
