"""AppCloud prototype test project 5: FastAPI with requirements.txt."""
import os

from fastapi import FastAPI

app = FastAPI(title="AppCloud testprojekt 5", docs_url=None, redoc_url=None, openapi_url=None)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "app": "p5-fastapi"}


@app.get("/")
def index() -> dict:
    # APP_GREETING is a runtime variable set by the driver; shows that runtime env reaches the app.
    return {"message": os.environ.get("APP_GREETING", "Hej fra AppCloud testprojekt 5")}
