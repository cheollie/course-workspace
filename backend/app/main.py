"""Development bootstrap only; no uploads or model requests yet."""
from pathlib import Path
import os
from dotenv import load_dotenv
from fastapi import FastAPI

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")
app = FastAPI(title="Course Workspace", version="0.1.0")

@app.get("/api/health")
def health():
    return {"status": "ok", "stage": "scaffold", "api_key_configured": bool(os.getenv("OPENAI_API_KEY"))}
