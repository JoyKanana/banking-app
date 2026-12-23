from datetime import datetime, timezone
from decimal import Decimal, ROUND_HALF_UP
from typing import Literal

from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from .db import get_db
from .models import PaymentIntent
from .routes import demo_user

router = APIRouter(
    prefix="/api/v1/international-payments",
    tags=["international payments"],
)

CurrencyCode = Literal["KES", "USD", "EUR", "GBP"]
InternationalRail = Literal["card", "remittance", "mpesa"]

RATES_PER_KES: dict[str, Decimal] = {
    "KES": Decimal("1"),
    "USD": Decimal("129.50"),
    "EUR": Decimal("140.20"),
    "GBP": Decimal("164.80"),
}

RAIL_STATUS: dict[str, str] = {
    "card": "review_required",
    "remittance": "review_required",
    "mpesa": "sandbox",
}


class InternationalRailOption(BaseModel):
    key: InternationalRail
    label: str
    provider: str
    status: Literal["review_required", "sandbox"]
    countries: list[str]
    expected_arrival: str


class InternationalQuoteRequest(BaseModel):
    amount: Decimal = Field(gt=0, le=Decimal("1000000"))
    currency: CurrencyCode
    rail: InternationalRail


class InternationalQuoteResponse(BaseModel):
    sender_amount: Decimal
    sender_currency: CurrencyCode
    recipient_amount: Decimal
    recipient_currency: Literal["KES"] = "KES"
    fee_amount: Decimal
    fee_currency: CurrencyCode
    total_charged: Decimal
    fx_rate: Decimal
    expected_arrival: str
    provider_status: str
    quoted_at: datetime


class InternationalIntentCreate(InternationalQuoteRequest):
    provider: str = Field(min_length=2, max_length=80)
    recipient_stage_name: str = Field(min_length=2, max_length=120)
    description: str | None = Field(default=None, max_length=255)


class InternationalIntentResponse(BaseModel):
    id: str
    status: str
    rail: InternationalRail
    provider: str
    sender_amount: Decimal
    sender_currency: CurrencyCode
    recipient_amount: Decimal
    recipient_currency: Literal["KES"] = "KES"
    fee_amount: Decimal
    total_charged: Decimal
    expected_arrival: str
    recipient_stage_name: str
    created_at: datetime


def rounded(value: Decimal) -> Decimal:
    return value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def fee_for(amount: Decimal, rail: InternationalRail) -> Decimal:
    if rail == "card":
        return rounded(amount * Decimal("0.029") + Decimal("0.35"))
    if rail == "remittance":
        return rounded(amount * Decimal("0.02") + Decimal("0.50"))
    return rounded(amount * Decimal("0.01") + Decimal("25"))


def arrival_for(rail: InternationalRail) -> str:
    if rail == "card":
        return "Usually minutes after provider approval"
    if rail == "remittance":
        return "Minutes to one business day"
    return "Usually minutes on supported rails"


def label_for(rail: InternationalRail) -> str:
    if rail == "card":
        return "International card checkout"
    if rail == "remittance":
        return "Bank or remittance transfer"
    return "Local M-Pesa payout"


def provider_for(rail: InternationalRail) -> str:
    if rail == "card":
        return "Flutterwave / Paystack"
    if rail == "remittance":
        return "Wise / regulated remittance partner"
    return "M-Pesa (Kenya)"


def build_quote(payload: InternationalQuoteRequest) -> InternationalQuoteResponse:
    rate = RATES_PER_KES[payload.currency]
    fee = fee_for(payload.amount, payload.rail)
    recipient_amount = rounded(max(payload.amount - fee, Decimal("0")) * rate)

    return InternationalQuoteResponse(
        sender_amount=rounded(payload.amount),
        sender_currency=payload.currency,
        recipient_amount=recipient_amount,
        fee_amount=fee,
        fee_currency=payload.currency,
        total_charged=rounded(payload.amount + fee),
        fx_rate=rate,
        expected_arrival=arrival_for(payload.rail),
        provider_status=RAIL_STATUS[payload.rail],
        quoted_at=datetime.now(timezone.utc),
    )


@router.get("/options", response_model=list[InternationalRailOption])
def international_options() -> list[InternationalRailOption]:
    return [
        InternationalRailOption(
            key="card",
            label=label_for("card"),
            provider=provider_for("card"),
            status="review_required",
            countries=["KE", "EU", "US", "ASIA"],
            expected_arrival=arrival_for("card"),
        ),
        InternationalRailOption(
            key="remittance",
            label=label_for("remittance"),
            provider=provider_for("remittance"),
            status="review_required",
            countries=["KE", "EU", "US", "ASIA"],
            expected_arrival=arrival_for("remittance"),
        ),
        InternationalRailOption(
            key="mpesa",
            label=label_for("mpesa"),
            provider=provider_for("mpesa"),
            status="sandbox",
            countries=["KE"],
            expected_arrival=arrival_for("mpesa"),
        ),
    ]


@router.post("/quote", response_model=InternationalQuoteResponse)
def international_quote(payload: InternationalQuoteRequest) -> InternationalQuoteResponse:
    return build_quote(payload)


@router.post(
    "/intents",
    response_model=InternationalIntentResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_international_intent(
    payload: InternationalIntentCreate,
    db: Session = Depends(get_db),
) -> InternationalIntentResponse:
    quote = build_quote(payload)
    method = {
        "card": "card",
        "remittance": "bank_transfer",
        "mpesa": "mobile_money",
    }[payload.rail]
    intent = PaymentIntent(
        user_id=demo_user(db).id,
        amount_minor=int(quote.total_charged * 100),
        currency=payload.currency,
        method=method,
        provider=payload.provider,
        status=RAIL_STATUS[payload.rail],
        recipient_stage_name=payload.recipient_stage_name,
        description=payload.description,
    )
    db.add(intent)
    db.commit()
    db.refresh(intent)

    return InternationalIntentResponse(
        id=intent.id,
        status=intent.status,
        rail=payload.rail,
        provider=payload.provider,
        sender_amount=quote.sender_amount,
        sender_currency=quote.sender_currency,
        recipient_amount=quote.recipient_amount,
        fee_amount=quote.fee_amount,
        total_charged=quote.total_charged,
        expected_arrival=quote.expected_arrival,
        recipient_stage_name=payload.recipient_stage_name,
        created_at=intent.created_at,
    )
