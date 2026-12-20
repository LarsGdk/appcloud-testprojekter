"""Offline smoke test (needs requirements-dev.txt installed). Not run by Coolify."""
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_health() -> None:
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "app": "p5-fastapi"}


def test_index_uses_env(monkeypatch) -> None:  # type: ignore[no-untyped-def]
    monkeypatch.setenv("APP_GREETING", "test")
    assert client.get("/").json() == {"message": "test"}


def test_docs_are_off() -> None:
    assert client.get("/docs").status_code == 404
