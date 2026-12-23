from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from .db import get_db
from .models import (
    Account,
    LedgerEntry,
    PaymentIntent,
    PublicProfile,
    User,
    Wishlist,
    WishlistItem,
)
from .schemas import (
    AccountResponse,
    LedgerEntryResponse,
    PaymentIntentCreate,
    PaymentIntentResponse,
    PaymentMethodResponse,
    ProfileResponse,
    ProfileUpdate,
    WishlistCreate,
    WishlistItemCreate,
    WishlistResponse,
)

router = APIRouter(prefix="/api/v1")


def demo_user(db: Session) -> User:
    user = db.scalar(select(User).where(User.email == "demo@relay.local"))
    if user is None:
        user = User(email="demo@relay.local", legal_name=None)
        db.add(user)
        db.flush()
    return user


def profile_for(db: Session, user: User) -> PublicProfile:
    profile = db.scalar(select(PublicProfile).where(PublicProfile.user_id == user.id))
    if profile is None:
        profile = PublicProfile(
            user_id=user.id,
            stage_name="Amina",
            display_name="Amina Wanjiru",
            profile_kind="personal",
            verification_status="demo_verified",
            is_visible=False,
        )
        db.add(profile)
        db.flush()
    return profile


@router.get("/profile", response_model=ProfileResponse)
def get_profile(db: Session = Depends(get_db)) -> PublicProfile:
    return profile_for(db, demo_user(db))


@router.put("/profile", response_model=ProfileResponse)
def update_profile(payload: ProfileUpdate, db: Session = Depends(get_db)) -> PublicProfile:
    profile = profile_for(db, demo_user(db))
    profile.stage_name = payload.stage_name
    profile.display_name = payload.display_name
    profile.bio = payload.bio
    profile.profile_kind = payload.profile_kind
    profile.is_visible = payload.is_visible
    db.commit()
    db.refresh(profile)
    return profile


@router.get("/accounts", response_model=list[AccountResponse])
def list_accounts(db: Session = Depends(get_db)) -> list[Account]:
    user = demo_user(db)
    accounts = db.scalars(
        select(Account).where(Account.user_id == user.id).order_by(Account.created_at)
    ).all()
    return list(accounts)


@router.get("/accounts/{account_id}/ledger", response_model=list[LedgerEntryResponse])
def list_ledger(account_id: str, db: Session = Depends(get_db)) -> list[LedgerEntry]:
    user = demo_user(db)
    account = db.scalar(
        select(Account).where(Account.id == account_id, Account.user_id == user.id)
    )
    if account is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Account not found")
    entries = db.scalars(
        select(LedgerEntry)
        .where(LedgerEntry.account_id == account_id)
        .order_by(LedgerEntry.created_at.desc())
    ).all()
    return list(entries)


def wishlist_response(db: Session, wishlist: Wishlist) -> WishlistResponse:
    items = db.scalars(
        select(WishlistItem)
        .where(WishlistItem.wishlist_id == wishlist.id)
        .order_by(WishlistItem.created_at.desc())
    ).all()
    return WishlistResponse(
        id=wishlist.id,
        name=wishlist.name,
        visibility=wishlist.visibility,
        share_token=wishlist.share_token,
        items=[item for item in items],
    )


@router.get("/wishlists", response_model=list[WishlistResponse])
def list_wishlists(db: Session = Depends(get_db)) -> list[WishlistResponse]:
    user = demo_user(db)
    wishlists = db.scalars(
        select(Wishlist).where(Wishlist.user_id == user.id).order_by(Wishlist.created_at.desc())
    ).all()
    return [wishlist_response(db, wishlist) for wishlist in wishlists]


@router.post("/wishlists", response_model=WishlistResponse, status_code=status.HTTP_201_CREATED)
def create_wishlist(payload: WishlistCreate, db: Session = Depends(get_db)) -> WishlistResponse:
    wishlist = Wishlist(user_id=demo_user(db).id, name=payload.name, visibility=payload.visibility)
    db.add(wishlist)
    db.commit()
    db.refresh(wishlist)
    return wishlist_response(db, wishlist)


@router.post(
    "/wishlists/{wishlist_id}/items",
    response_model=WishlistResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_wishlist_item(
    wishlist_id: str,
    payload: WishlistItemCreate,
    db: Session = Depends(get_db),
) -> WishlistResponse:
    user = demo_user(db)
    wishlist = db.scalar(
        select(Wishlist).where(Wishlist.id == wishlist_id, Wishlist.user_id == user.id)
    )
    if wishlist is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Wishlist not found")
    db.add(
        WishlistItem(
            wishlist_id=wishlist.id,
            title=payload.title,
            url=payload.url,
            price_minor=payload.price_minor,
            currency=payload.currency.upper(),
            priority=payload.priority,
            notes=payload.notes,
        )
    )
    db.commit()
    db.refresh(wishlist)
    return wishlist_response(db, wishlist)


@router.get("/payment-methods", response_model=list[PaymentMethodResponse])
def payment_methods() -> list[PaymentMethodResponse]:
    return [
        PaymentMethodResponse(
            key="card",
            label="International cards",
            status="review_required",
            countries=["KE", "EU", "US", "ASIA"],
        ),
        PaymentMethodResponse(
            key="bank_transfer",
            label="Bank or remittance transfer",
            status="review_required",
            countries=["KE", "EU", "US", "ASIA"],
        ),
        PaymentMethodResponse(
            key="mobile_money",
            label="M-Pesa and supported mobile money",
            status="sandbox",
            countries=["KE", "UG", "TZ", "GH", "NG", "ZA"],
        ),
        PaymentMethodResponse(
            key="relay",
            label="Relay-to-Relay",
            status="available",
            countries=["KE", "EU", "US", "ASIA"],
        ),
    ]


@router.post(
    "/payment-intents",
    response_model=PaymentIntentResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_payment_intent(
    payload: PaymentIntentCreate,
    db: Session = Depends(get_db),
) -> PaymentIntent:
    intent = PaymentIntent(
        user_id=demo_user(db).id,
        amount_minor=payload.amount_minor,
        currency=payload.currency.upper(),
        method=payload.method,
        provider=payload.provider,
        recipient_stage_name=payload.recipient_stage_name,
        description=payload.description,
        status="requires_provider" if payload.method != "relay" else "ready",
    )
    db.add(intent)
    db.commit()
    db.refresh(intent)
    return intent
