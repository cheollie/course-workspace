from fastapi.testclient import TestClient
from app.main import app

def test_health_does_not_expose_credentials(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test-secret-not-for-output")
    response = TestClient(app).get("/api/health")
    assert response.status_code == 200
    assert response.json()["api_key_configured"] is True
    assert "test-secret-not-for-output" not in response.text
