from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    stage_name: str
    display_name: str | None
    bio: str | None
    profile_kind: str
    verification_status: str
    is_visible: bool


class ProfileUpdate(BaseModel):
    stage_name: str = Field(min_length=2, max_length=120)
    display_name: str | None = Field(default=None, max_length=120)
    bio: str | None = Field(default=None, max_length=1000)
    profile_kind: Literal["personal", "creator", "professional"] = "personal"
    is_visible: bool = False


class AccountResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    kind: str
    currency: str
    available_minor: int
    pending_minor: int
    reserved_minor: int


class LedgerEntryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    account_id: str
    entry_type: str
    amount_minor: int
    currency: str
    status: str
    description: str
    created_at: datetime


class WishlistItemCreate(BaseModel):
    title: str = Field(min_length=1, max_length=160)
    url: str | None = Field(default=None, max_length=500)
    price_minor: int | None = Field(default=None, ge=0)
    currency: str = Field(default="KES", min_length=3, max_length=3)
    priority: Literal["low", "normal", "high"] = "normal"
    notes: str | None = Field(default=None, max_length=1000)


class WishlistCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    visibility: Literal["private", "shared", "public"] = "private"


class WishlistItemResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    title: str
    url: str | None
    price_minor: int | None
    currency: str
    priority: str
    notes: str | None


class WishlistResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    visibility: str
    share_token: str
    items: list[WishlistItemResponse] = []


class PaymentIntentCreate(BaseModel):
    amount_minor: int = Field(gt=0)
    currency: str = Field(min_length=3, max_length=3)
    method: Literal["card", "bank_transfer", "mobile_money", "relay"] = "card"
    provider: str | None = Field(default=None, max_length=80)
    recipient_stage_name: str | None = Field(default=None, max_length=120)
    description: str | None = Field(default=None, max_length=255)


class PaymentIntentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    amount_minor: int
    currency: str
    method: str
    provider: str | None
    status: str
    recipient_stage_name: str | None
    description: str | None
    created_at: datetime


class PaymentMethodResponse(BaseModel):
    key: str
    label: str
    status: Literal["available", "review_required", "sandbox", "not_supported"]
    countries: list[str]
