# Cynbit — Interactive Project Scoping & Architecture Engine

An independent full-stack prototype developed for Cynbit's Phase 2 Full Stack Developer Intern technical assessment.

## Live Deployment

| Deliverable | Link |
| --- | --- |
| Working Prototype | [Live Dashboard](https://cynbit-scoping-engine.vercel.app/) |
| Backend API | [Render Service](https://cynbit-scoping-engine.onrender.com) |
| API Health Check | [Health Endpoint](https://cynbit-scoping-engine.onrender.com/api/health) |
| GitHub Repository | [Source Code](https://github.com/sachinu7705/cynbit-scoping-engine) |
| Technical Report | [View PDF Report](https://drive.google.com/file/d/1RYuLdmpUMSxOlgWUs-JAHmPZceVkOd6X/view?usp=sharing) |

> The free backend may take additional time to respond after inactivity. This is an independent assessment prototype, not an official Cynbit production service.

<p align="center">
  <img width="1355" height="594" alt="Cynbit Scoping Engine Dashboard" src="https://github.com/user-attachments/assets/54df886b-e564-4b17-b509-bfcfa82bb6e2" />
</p>

## Problem Statement

Potential clients visiting Cynbit's website may understand their business objectives but struggle to determine the technical architecture, development requirements, estimated budget, suitable technology stack and delivery timeline for their project.

A traditional inquiry form does not provide immediate technical guidance, which can result in uncertainty before the initial engineering consultation.

## Proposed Solution

The Interactive Project Scoping & Architecture Engine provides a structured pre-consultation experience that transforms business requirements into an interactive technical blueprint.

The solution aims to:

- Improve the client discovery experience.
- Reduce uncertainty regarding project requirements.
- Provide indicative budget and timeline estimates.
- Generate useful architecture recommendations.
- Improve the quality of early engineering discussions.
- Enable structured technical documentation.

Actual conversion improvements have not yet been measured.

## Key Features

### Project Scoping

- AI Agentic Workflows
- Full-Stack SaaS
- Zero-Trust Cloud
- MVP, Growth and Enterprise project scales
- Configurable compliance requirements
- Dynamic architecture generation

### Interactive Architecture Blueprint

- Automatically generated architecture nodes
- Dynamic system connections
- Continuous animated data-flow simulation
- Automatically fitted architecture canvas
- Architecture status indicator
- Shareable project configurations

### Project Estimation Engine

- Dynamic budget calculation
- INR and USD estimates
- Estimated development timeline
- Sprint recommendations
- Recommended technology stack
- Configuration-based calculations

### Export and Engineering Review

- Professional technical PDF brief
- Architecture JSON export
- Shareable blueprint URL
- Demo engineering-review inquiry submission

### Security and Validation

- Server-side input validation
- API rate limiting
- CORS configuration
- HTTP security headers
- Malformed JSON handling
- Payload size restrictions
- Parameterized database operations
- Structured error responses

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, JavaScript, Vite |
| Styling | CSS |
| Architecture Visualization | React Flow |
| PDF Generation | jsPDF |
| Backend | Python, Flask |
| Database | SQLite |
| API Security | Flask-CORS, Flask-Limiter |
| Production Server | Gunicorn |
| Backend Testing | pytest |
| Frontend Quality | ESLint |
| Version Control | Git and GitHub |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## System Architecture

```mermaid
flowchart LR
    A[React Dashboard] -->|HTTPS REST API| B[Flask Backend]
    B --> C[Input Validation]
    C --> D[Estimation Engine]
    C --> E[Architecture Generator]
    C --> F[Demo Inquiry Management]
    F --> G[(SQLite Database)]
    D --> A
    E --> A
    A --> H[PDF Export]
    A --> I[JSON Export]
    A --> J[Share Blueprint]
```

The architecture displayed in the dashboard represents recommended project infrastructure based on the selected configuration. The animated data flow is a simulation, not actual production network traffic.

## Project Structure

```text
cynbit-scoping-engine/
├── backend/
│   ├── app.py
│   ├── architecture.py
│   ├── database.py
│   ├── estimator.py
│   ├── requirements.txt
│   └── tests/
│       └── test_api.py
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── docs/
├── .gitignore
└── README.md
```

## Local Installation

### Prerequisites

- Git
- Python 3
- Node.js compatible with the project's Vite version
- npm

### Clone Repository

```bash
git clone https://github.com/sachinu7705/cynbit-scoping-engine.git

cd cynbit-scoping-engine
```

### Backend Setup

Open Terminal 1:

```bash
cd backend

python3 -m venv venv

source venv/bin/activate

pip install -r requirements.txt

flask --app app run --host 127.0.0.1 --port 5050
```

Backend URL:

http://127.0.0.1:5050

Health Check:

http://127.0.0.1:5050/api/health

### Frontend Setup

Open Terminal 2:

```bash
cd cynbit-scoping-engine/frontend

npm ci

printf 'VITE_API_URL=http://127.0.0.1:5050\n' > .env.local

npm run dev
```

If an existing `.env.local` file contains other settings, update the API URL without overwriting those settings.

Frontend URL:

http://localhost:5173

## API Documentation

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Backend service health |
| POST | `/api/estimate` | Generate project estimates and architecture |
| POST | `/api/leads` | Submit demo engineering-review inquiry |

### Example API Request

```bash
curl -X POST http://127.0.0.1:5050/api/estimate \
-H "Content-Type: application/json" \
-d '{
    "track": "ai_agent",
    "scale": "enterprise",
    "compliance": [
        "RBAC & Audit Logs",
        "SOC 2 Readiness"
    ]
}'
```

### Example Estimation Result

| Parameter | Result |
| --- | --- |
| Project Track | AI Automation & Agentic Workflows |
| Project Scale | Enterprise |
| Estimated Budget | INR 565,000 – 847,500 |
| Estimated Timeline | 7–9 Weeks |
| Development Sprints | 4–5 Sprints |

The calculations are illustrative and do not represent official Cynbit pricing.

## Testing and Quality Assurance

### Backend Automated Testing

```bash
cd backend

source venv/bin/activate

python -m pytest tests -v
```

The automated test suite covers:

- Health endpoint
- All project tracks
- All project scales
- Budget calculation
- Architecture connections
- Invalid inputs
- Missing fields
- Malformed JSON
- Duplicate compliance selections
- Demo inquiry submission
- Email validation
- Security headers
- CORS validation
- Large payload handling
- Unknown endpoints
- Incorrect HTTP methods

### Frontend Testing

```bash
cd frontend

npm run lint

npm run build

npm audit
```

## Test Results

| Test | Recorded Result |
| --- | --- |
| Backend Automated Tests | 24/24 Passed |
| Backend Test Execution | 0.31 Seconds |
| Frontend ESLint | 0 Errors |
| Production Build | Successful |
| Latest Build Time | 896 ms |
| npm Dependency Audit | 0 Reported Vulnerabilities |
| Backend Health Check | HTTP 200 |
| CORS Preflight Validation | HTTP 200 |

A non-blocking dependency directive warning remained in the production build. Full hosted functionality should be verified after deployment and environment changes.

## Performance Optimization

The PDF generation library was moved into a separate dynamically loaded JavaScript chunk to reduce the main application bundle.

| Metric | Before Optimization | After Optimization |
| --- | --- | --- |
| Main JavaScript Bundle | 886.72 KB | 488.99 KB |
| Bundle Reduction | — | 44.85% |

This represents a measured reduction in the main bundle size, rather than a measured improvement in page loading time.

## Deployment

### Backend — Render

| Configuration | Value |
| --- | --- |
| Runtime | Python |
| Root Directory | backend |
| Build Command | pip install -r requirements.txt |
| Start Command | gunicorn --bind 0.0.0.0:$PORT app:app |
| Health Check | /api/health |

Environment variable:

```env
ALLOWED_ORIGINS=https://cynbit-scoping-engine.vercel.app,http://localhost:5173,http://127.0.0.1:5173
```

Backend URL:

https://cynbit-scoping-engine.onrender.com

### Frontend — Vercel

| Configuration | Value |
| --- | --- |
| Framework | Vite |
| Root Directory | frontend |
| Build Command | npm run build |
| Output Directory | dist |

Environment variable:

```env
VITE_API_URL=https://cynbit-scoping-engine.onrender.com
```

Live Application:

https://cynbit-scoping-engine.vercel.app/

## Business Value

The proposed improvement aims to provide:

- Better client engagement.
- More structured project inquiries.
- Improved understanding of technical requirements.
- Greater transparency around indicative project costs.
- Easier preparation for engineering consultations.
- Reduced repetitive initial discovery discussions.

These are expected benefits that would need to be validated through real-world usage.

## Current Limitations

- Budget and timeline estimates are illustrative.
- USD conversion uses a fixed demonstration exchange rate.
- Architecture animations represent simulated data flow.
- Free Render hosting may introduce cold-start delays.
- SQLite data may not persist across hosted redeployments.
- Production authentication and CRM integration are outside the current prototype scope.

## Future Improvements

- PostgreSQL database integration.
- Production authentication and authorization.
- CRM integration.
- Persistent project workspaces.
- Advanced estimation algorithms.
- Administrative dashboard.
- Real-time collaboration.
- Authorized analytics and conversion measurement.
- Continuous integration and automated deployment testing.

## Technical Assessment Report

The complete technical report includes:

- Problem statement
- Proposed improvement
- Technology stack selection
- System architecture
- Implementation details
- API design
- Security and validation
- Testing results
- Performance optimization
- Deployment configuration
- Limitations and future improvements

[View Final Technical Assessment Report — PDF](https://drive.google.com/file/d/1RYuLdmpUMSxOlgWUs-JAHmPZceVkOd6X/view?usp=sharing)

## Developer

**Sachin**

B.Tech — Electronics and Computer Engineering

Guru Nanak Dev University, Amritsar

GitHub: https://github.com/sachinu7705

## Assessment Information

- Company: Cynbit Technologies
- Applied Role: Full Stack Developer Intern
- Assessment: Phase 2 — Technical Role Assessment
- Project: Interactive Project Scoping & Architecture Engine
- Submission Deadline: December 31, 2026

---

Developed as an independent technical assessment prototype for Cynbit Technologies.
