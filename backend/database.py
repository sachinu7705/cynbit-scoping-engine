import sqlite3
import json
import os
from pathlib import Path
from datetime import datetime, timezone
from uuid import uuid4

DB_PATH = os.getenv(
    "DATABASE_PATH",
    str(Path(__file__).parent / "cynbit.db")
)


def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS leads (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                track TEXT NOT NULL,
                scale TEXT NOT NULL,
                compliance TEXT NOT NULL,
                estimate TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)


def save_lead(name, email, track, scale, compliance, estimate):
    lead_id = "CYN-" + uuid4().hex[:12].upper()

    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
            INSERT INTO leads (
                id, name, email, track, scale,
                compliance, estimate, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            lead_id,
            name,
            email,
            track,
            scale,
            json.dumps(compliance),
            json.dumps(estimate),
            datetime.now(timezone.utc).isoformat()
        ))

    return lead_id
