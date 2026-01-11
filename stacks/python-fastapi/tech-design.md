# Technical Design — Python + FastAPI

## Modules
- `app/main.py` app factory + routers
- `app/api/*` routers and endpoints
- `app/models.py` SQLModel/SQLAlchemy models
- `app/services/llm.py` LLM client wrapper
- `app/core/config.py` settings via env vars

## Security
- Dependency-injected auth with JWT
- Rate limiting (proxy or middleware)

---

**Author:** Terry Carson / CPIprint
