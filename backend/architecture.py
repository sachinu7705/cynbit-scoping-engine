def generate_architecture(track):
    nodes = [
        {
            "id": "client",
            "title": "Client App",
            "subtitle": "React SPA / Mobile App",
            "icon": "monitor",
            "position": {"x": 0, "y": 160}
        },
        {
            "id": "gateway",
            "title": "API Gateway",
            "subtitle": "Rate Limiter / CORS",
            "icon": "server",
            "position": {"x": 230, "y": 160}
        },
        {
            "id": "auth",
            "title": "Zero-Trust Auth Layer",
            "subtitle": "JWT / RBAC",
            "icon": "shield",
            "position": {"x": 460, "y": 160}
        }
    ]

    configurations = {
        "ai_agent": [
            ("core", "Agent Orchestrator",
             "Flask / Agent Workflow", "brain"),
            ("db", "PostgreSQL DB",
             "Relational Storage", "database"),
            ("ai", "LLM Engine / Vector DB",
             "RAG Pipeline", "network")
        ],
        "saas": [
            ("core", "Core Microservice",
             "REST API / Business Logic", "cpu"),
            ("db", "PostgreSQL DB",
             "Multi-Tenant Storage", "database"),
            ("cache", "Redis Cache",
             "Session / Performance", "layers")
        ],
        "cloud_zero_trust": [
            ("core", "Policy Engine",
             "Access Control / Audit Logs", "shield"),
            ("db", "Secrets Vault",
             "Encrypted Storage", "lock"),
            ("metrics", "Telemetry Engine",
             "Prometheus / Monitoring", "activity")
        ]
    }

    positions = [
        {"x": 690, "y": 160},
        {"x": 920, "y": 35},
        {"x": 920, "y": 285}
    ]

    for item, position in zip(configurations[track], positions):
        node_id, title, subtitle, icon = item

        nodes.append({
            "id": node_id,
            "title": title,
            "subtitle": subtitle,
            "icon": icon,
            "position": position
        })

    connections = [
        ("client", "gateway"),
        ("gateway", "auth"),
        ("auth", "core"),
        ("core", nodes[4]["id"]),
        ("core", nodes[5]["id"])
    ]

    edges = [
        {
            "id": f"{source}-{target}",
            "source": source,
            "target": target
        }
        for source, target in connections
    ]

    return {
        "nodes": nodes,
        "edges": edges
    }
