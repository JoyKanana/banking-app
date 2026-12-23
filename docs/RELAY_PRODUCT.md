# Relay product foundation

Project Relay is being shaped as a privacy-first money, identity, wishlist, and work hub.

## Included in this foundation

- Personal and professional/stage-name profiles
- Verification status kept separate from the public profile
- Personal, savings, and creator subaccounts
- Ledger entry and payment-intent models
- Wishlists with visibility and share tokens
- Payment-method availability by rail and country
- FastAPI backend with SQLite development support and PostgreSQL configuration
- React Router basename and GitHub Pages SPA fallback

## Product boundaries

The frontend can run with demo data. The backend currently creates payment intents and records state, but it does not move real money. External providers must be added through provider adapters after the business, payment category, and country are approved.

Before production:

- Add authentication and MFA
- Add PostgreSQL migrations with Alembic
- Encrypt private identity data and use a verification provider
- Add idempotency and signed webhooks for payment providers
- Add double-entry posting rules and reconciliation jobs
- Add rate limiting, audit logging, monitoring, backups, and incident recovery
- Add country-specific legal and compliance review
