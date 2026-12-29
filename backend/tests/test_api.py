import sqlite3

import pytest


VALID_CONFIG = {
    "track": "ai_agent",
    "scale": "enterprise",
    "compliance": [
        "RBAC & Audit Logs",
        "SOC 2 Readiness"
    ]
}


@pytest.fixture(scope="session")
def test_client(tmp_path_factory):
    import os

    db_path = tmp_path_factory.mktemp("database") / "test.db"

    os.environ["DATABASE_PATH"] = str(db_path)

    from app import app

    app.config["TESTING"] = True

    with app.test_client() as client:
        yield client, db_path


def test_health(test_client):
    client, _ = test_client

    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json["status"] == "ok"


@pytest.mark.parametrize("track", [
    "ai_agent",
    "saas",
    "cloud_zero_trust"
])
def test_project_tracks(test_client, track):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "track": track
    })

    assert response.status_code == 200
    assert len(response.json["architecture"]["nodes"]) == 6
    assert len(response.json["architecture"]["edges"]) == 5
    assert len(response.json["stack"]) > 0


@pytest.mark.parametrize("scale", [
    "mvp",
    "growth",
    "enterprise"
])
def test_project_scales(test_client, scale):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "scale": scale
    })

    assert response.status_code == 200

    budget = response.json["budget"]
    timeline = response.json["timeline"]

    assert budget["minInr"] > 0
    assert budget["maxInr"] >= budget["minInr"]

    assert timeline["maxWeeks"] >= timeline["minWeeks"]


def test_expected_budget(test_client):
    client, _ = test_client

    response = client.post(
        "/api/estimate",
        json=VALID_CONFIG
    )

    assert response.status_code == 200
    assert response.json["budget"]["minInr"] == 565000
    assert response.json["budget"]["maxInr"] == 847500


def test_architecture_connections(test_client):
    client, _ = test_client

    response = client.post(
        "/api/estimate",
        json=VALID_CONFIG
    )

    assert response.status_code == 200

    graph = response.json["architecture"]

    ids = {node["id"] for node in graph["nodes"]}

    assert len(ids) == len(graph["nodes"])

    for edge in graph["edges"]:
        assert edge["source"] in ids
        assert edge["target"] in ids


def test_invalid_track(test_client):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "track": "invalid"
    })

    assert response.status_code == 400


def test_invalid_scale(test_client):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "scale": "invalid"
    })

    assert response.status_code == 400


def test_invalid_compliance(test_client):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "compliance": ["Invalid option"]
    })

    assert response.status_code == 400


def test_missing_fields(test_client):
    client, _ = test_client

    response = client.post("/api/estimate", json={})

    assert response.status_code == 400


def test_malformed_json(test_client):
    client, _ = test_client

    response = client.post(
        "/api/estimate",
        data="{invalid",
        content_type="application/json"
    )

    assert response.status_code == 400


def test_duplicate_compliance(test_client):
    client, _ = test_client

    first = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "compliance": ["RBAC & Audit Logs"]
    })

    second = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "compliance": [
            "RBAC & Audit Logs",
            "RBAC & Audit Logs"
        ]
    })

    assert first.status_code == 200
    assert second.status_code == 200
    assert first.json["budget"] == second.json["budget"]


def test_lead_submission(test_client):
    client, db_path = test_client

    response = client.post("/api/leads", json={
        **VALID_CONFIG,
        "name": "Demo User",
        "email": "demo@example.com"
    })

    assert response.status_code == 201
    assert response.json["status"] == "saved"

    lead_id = response.json["leadId"]

    with sqlite3.connect(db_path) as conn:
        record = conn.execute(
            "SELECT email FROM leads WHERE id = ?",
            (lead_id,)
        ).fetchone()

    assert record is not None
    assert record[0] == "demo@example.com"


def test_invalid_email(test_client):
    client, _ = test_client

    response = client.post("/api/leads", json={
        **VALID_CONFIG,
        "name": "Demo User",
        "email": "invalid-email"
    })

    assert response.status_code == 400


def test_missing_name(test_client):
    client, _ = test_client

    response = client.post("/api/leads", json={
        **VALID_CONFIG,
        "name": "",
        "email": "demo@example.com"
    })

    assert response.status_code == 400


def test_security_headers(test_client):
    client, _ = test_client

    response = client.get("/api/health")

    assert response.headers["X-Content-Type-Options"] == "nosniff"
    assert response.headers["X-Frame-Options"] == "DENY"
    assert response.headers["Cache-Control"] == "no-store"


def test_allowed_cors(test_client):
    client, _ = test_client

    response = client.get("/api/health", headers={
        "Origin": "http://localhost:5173"
    })

    assert response.headers.get(
        "Access-Control-Allow-Origin"
    ) == "http://localhost:5173"


def test_disallowed_cors(test_client):
    client, _ = test_client

    response = client.get("/api/health", headers={
        "Origin": "https://example.org"
    })

    assert "Access-Control-Allow-Origin" not in response.headers


def test_large_payload(test_client):
    client, _ = test_client

    response = client.post("/api/estimate", json={
        **VALID_CONFIG,
        "data": "a" * 20000
    })

    assert response.status_code == 413


def test_unknown_endpoint(test_client):
    client, _ = test_client

    response = client.get("/api/unknown")

    assert response.status_code == 404


def test_wrong_method(test_client):
    client, _ = test_client

    response = client.get("/api/estimate")

    assert response.status_code == 405
