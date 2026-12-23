# Project Relay API

Python/FastAPI foundation for Project Relay.

The API is intentionally provider-neutral. It models Relay's public profile, private verification status, subaccounts, ledger entries, wishlists, payment intents, and payment-method availability.

## Run locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

API documentation is available at `http://localhost:8000/docs`.

The default development database is SQLite. Set `RELAY_DATABASE_URL` to a PostgreSQL connection string for shared environments.

## Important

Demo mode seeds example accounts and uses a demo user. It does not authenticate users or move real money. Before production, add authentication, migrations, provider webhooks, idempotency keys, audit logging, encrypted identity storage, rate limiting, and compliance controls.
