TRACKS = {
    "ai_agent": {
        "label": "AI Automation & Agentic Workflows",
        "base_cost": 250000,
        "base_weeks": 5,
        "stack": [
            "React / Next.js",
            "Python / Flask",
            "Docker",
            "PostgreSQL",
            "LangChain",
            "Redis",
            "RBAC"
        ]
    },
    "saas": {
        "label": "Full-Stack SaaS Platform",
        "base_cost": 300000,
        "base_weeks": 6,
        "stack": [
            "React / Vite",
            "Python / Flask",
            "PostgreSQL",
            "Docker",
            "Redis",
            "JWT / RBAC"
        ]
    },
    "cloud_zero_trust": {
        "label": "Cloud Migration & Zero-Trust",
        "base_cost": 220000,
        "base_weeks": 4,
        "stack": [
            "Docker",
            "Nginx",
            "Python",
            "Prometheus",
            "TLS / mTLS",
            "Zero-Trust IAM"
        ]
    }
}

SCALES = {
    "mvp": 1.0,
    "growth": 1.4,
    "enterprise": 1.9
}

COMPLIANCE_OPTIONS = {
    "RBAC & Audit Logs",
    "SOC 2 Readiness",
    "Encryption at Rest"
}

DEMO_EXCHANGE_RATE = 84


def validate_config(data):
    if not isinstance(data, dict):
        raise ValueError("JSON object required")

    track = data.get("track")
    scale = data.get("scale")
    compliance = data.get("compliance", [])

    if not isinstance(track, str) or track not in TRACKS:
        raise ValueError("Invalid project track")

    if not isinstance(scale, str) or scale not in SCALES:
        raise ValueError("Invalid project scale")

    if not isinstance(compliance, list):
        raise ValueError("Compliance must be a list")

    if any(
        not isinstance(item, str)
        or item not in COMPLIANCE_OPTIONS
        for item in compliance
    ):
        raise ValueError("Invalid compliance option")

    return track, scale, list(dict.fromkeys(compliance))


def calculate_estimate(track, scale, compliance):
    config = TRACKS[track]
    multiplier = SCALES[scale]

    compliance_cost = len(compliance) * 45000

    min_cost = int(
        config["base_cost"] * multiplier + compliance_cost
    )

    max_cost = int(min_cost * 1.5)

    min_weeks = max(
        2,
        int(config["base_weeks"] * (0.85 + 0.15 * multiplier))
        + len(compliance)
    )

    max_weeks = min_weeks + 2

    return {
        "trackLabel": config["label"],
        "budget": {
            "minInr": min_cost,
            "maxInr": max_cost,
            "minUsd": round(min_cost / DEMO_EXCHANGE_RATE),
            "maxUsd": round(max_cost / DEMO_EXCHANGE_RATE)
        },
        "timeline": {
            "minWeeks": min_weeks,
            "maxWeeks": max_weeks,
            "sprints": f"{(min_weeks + 1) // 2}-{(max_weeks + 1) // 2} Sprints"
        },
        "stack": config["stack"],
        "disclaimer": (
            "Illustrative estimate, not official Cynbit pricing. "
            "USD conversion uses a fixed demonstration exchange rate."
        )
    }
