import os
import re

from datetime import datetime, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

from estimator import calculate_estimate, validate_config
from architecture import generate_architecture
from database import init_db, save_lead


app = Flask(__name__)

app.config["MAX_CONTENT_LENGTH"] = 16 * 1024

allowed_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173"
).split(",")

CORS(app, resources={
    r"/api/*": {
        "origins": allowed_origins
    }
})

limiter = Limiter(
    get_remote_address,
    app=app,
    default_limits=["120 per hour"],
    storage_uri="memory://"
)

init_db()


@app.after_request
def security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/api/health")
@limiter.exempt
def health():
    return jsonify({
        "status": "ok",
        "service": "Cynbit Scoping Engine",
        "mode": "demo",
        "timestamp": datetime.now(timezone.utc).isoformat()
    })


@app.post("/api/estimate")
@limiter.limit("60 per minute")
def estimate():
    data = request.get_json(silent=True)

    try:
        track, scale, compliance = validate_config(data)

        result = calculate_estimate(
            track, scale, compliance
        )

        result["architecture"] = generate_architecture(track)

        return jsonify(result)

    except ValueError as error:
        return jsonify({"error": str(error)}), 400


@app.post("/api/leads")
@limiter.limit("10 per minute")
def submit_lead():
    data = request.get_json(silent=True)

    try:
        track, scale, compliance = validate_config(data)

        name = data.get("name")
        email = data.get("email")

        if not isinstance(name, str) or not name.strip():
            raise ValueError("Name is required")

        if len(name.strip()) > 100:
            raise ValueError("Name is too long")

        if not isinstance(email, str) or not re.fullmatch(
            r"[^@\s]+@example\.(com|org|net)",
            email.strip(),
            re.IGNORECASE
        ):
            raise ValueError("Use a fictional example.com email for this demo")

        result = calculate_estimate(
            track, scale, compliance
        )

        lead_id = save_lead(
            name.strip(),
            email.strip().lower(),
            track,
            scale,
            compliance,
            result
        )

        return jsonify({
            "status": "saved",
            "leadId": lead_id,
            "message": "Demo project inquiry saved locally."
        }), 201

    except ValueError as error:
        return jsonify({"error": str(error)}), 400


@app.errorhandler(429)
def rate_limit_error(error):
    return jsonify({
        "error": "Rate limit exceeded. Try again later."
    }), 429


@app.errorhandler(413)
def payload_error(error):
    return jsonify({
        "error": "Request payload too large"
    }), 413


@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "error": "Endpoint not found"
    }), 404


@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        "error": "Internal server error"
    }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5050,
        debug=False
    )
