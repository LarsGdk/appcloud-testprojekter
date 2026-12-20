# Testprojekt 5 – FastAPI med requirements.txt

**Tester:**
- Nixpacks' Python-detektion (`requirements.txt`, `.python-version`) og en eksplicit startkommando (`uvicorn main:app --host 0.0.0.0 --port 8000`).
- En runtime-variabel (`APP_GREETING`) når frem til appen (`/`).
- Sundhedstjek `/health`. `/docs` er slået fra.
- `appcloud-scenario.deploy-key.json` er samme app fra et **privat** repository med deploy-nøgle (kun hvis Lars har godkendt et privat testrepository).

Lokalt: `pip install -r requirements-dev.txt && pytest test_main.py`.
