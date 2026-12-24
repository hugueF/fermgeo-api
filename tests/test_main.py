from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200


def test_read_annonces():
    response = client.get("/annonces/")
    assert response.status_code == 200