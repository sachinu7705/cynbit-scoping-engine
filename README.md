Cynbit — Interactive Project Scoping & Architecture Engine
An independent full-stack prototype developed for Cynbit's Phase 2 Full Stack Developer Intern technical assessment.
Live deployment
Deliverable	Link
Working prototype	Live dashboard
Backend API	Render service
Backend health check	Health endpoint
Source code	GitHub repository
Technical report	PDF on Google Drive
The free backend may take additional time to respond after inactivity. This is a standalone assessment demonstration, not an official Cynbit quotation or production service.

<img width="1355" height="594" alt="1" src="https://github.com/user-attachments/assets/54df886b-e564-4b17-b509-bfcfa82bb6e2" />


Problem statement
A prospective client may understand their business goals but need help translating them into technical requirements, project cost, delivery timelines and an appropriate system architecture. A general inquiry form alone does not offer that structured guidance.

This prototype proposes an interactive pre-consultation experience that turns project requirements into an estimated scope and architecture blueprint. It aims to reduce uncertainty before an engineering review; actual conversion improvements have not been measured.
Features
- Three project tracks: AI Agentic Workflows, Full-Stack SaaS and Zero-Trust Cloud.
- Configurable scale (MVP, growth or enterprise) and compliance requirements.
- Rule-based budget estimates in INR and USD, delivery timelines and recommended technology stack.
- Automatically generated system architecture with animated data flow.
- Fixed, automatically fitted architecture canvas.
- Shareable project configuration and JSON blueprint export.
- Downloadable technical PDF brief.
- Demo engineering-review inquiry submission.
- Server-side input validation, request limits, CORS configuration and security headers.
Technology stack
Layer	Technologies	Purpose
Frontend	React, Vite, CSS	Interactive dashboard and optimized client build
Visualization	React Flow	Architecture nodes and connections
Export	jsPDF	On-demand PDF generation
Backend	Python, Flask, Flask-CORS, Flask-Limiter	REST API, validation and estimation
Persistence	SQLite	Demo inquiry storage
Testing	pytest, ESLint	API regression checks and frontend linting
Hosting	Vercel, Render, Gunicorn	Frontend and backend deployment
Architecture
```mermaid
flowchart LR
    A[React dashboard] -->|HTTPS and JSON| B[Flask REST API]
    B --> C[Input validation]
    C --> D[Estimation engine]
    C --> E[Architecture generator]
    C --> F[Demo inquiry storage]
    F --> G[(SQLite)]
    D --> A
    E --> A
    A --> H[PDF and JSON exports]
```
The displayed client-system blueprint is a recommendation generated from the user's configuration, not a set of running infrastructure services. The animated links illustrate proposed data flow rather than live traffic.
Repository layout
cynbit-scoping-engine/
├── backend/
│   ├── app.py
│   ├── architecture.py
│   ├── database.py
│   ├── estimator.py
│   ├── requirements.txt
│   └── tests/
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── docs/
└── README.md
Run locally
Requirements: Git, Python 3, a compatible Node.js version and npm.

Clone the repository:
git clone https://github.com/sachinu7705/cynbit-scoping-engine.git
cd cynbit-scoping-engine
Start the backend in terminal 1:
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
flask --app app run --host 127.0.0.1 --port 5050
Start the frontend in terminal 2, from the repository root:
cd frontend
npm ci
printf 'VITE_API_URL=http://127.0.0.1:5050\n' > .env.local
npm run dev
Open http://localhost:5173. If you have an existing local environment configuration, update its API URL instead of overwriting it.
API usage
Method	Endpoint	Description
GET	/api/health	Service health
POST	/api/estimate	Project estimate and architecture
POST	/api/leads	Demo engineering-review inquiry
Example estimation request:
curl -X POST http://127.0.0.1:5050/api/estimate \
  -H "Content-Type: application/json" \
  -d '{"track":"ai_agent","scale":"enterprise","compliance":["RBAC & Audit Logs","SOC 2 Readiness"]}'
The demonstrated configuration returned an indicative budget of INR 565,000–847,500 and a 7–9 week timeline. Results vary with configuration and are not binding quotations.
Testing and quality checks
Backend:
cd backend
source venv/bin/activate
python -m pytest tests -v
Frontend (from the repository root):
cd frontend
npm ci
npm run lint
npm run build
npm audit
Recorded local verification results:
Check	Result
Backend automated tests	24 passed in 0.31 seconds
Frontend lint	No errors
Production build	Successful
npm audit	No reported vulnerabilities at time of testing
Main minified JS bundle	886.72 KB reduced to 488.99 KB (~44.85%)
Hosted backend health	HTTP 200 in deployment logs
Hosted CORS preflight	HTTP 200; Vercel origin allowed
The PDF library is loaded on demand to reduce the initial JavaScript bundle. A non-blocking dependency directive warning remained in the production build. The full hosted user flow should be verified after deployment and CORS changes.
Deployment configuration
Backend — Render
- Runtime: Python
- Root directory: backend
- Build command: pip install -r requirements.txt
- Start command: gunicorn --bind 0.0.0.0:$PORT app:app
- Health check path: /api/health
- Environment variable: ALLOWED_ORIGINS=https://cynbit-scoping-engine.vercel.app,http://localhost:5173,http://127.0.0.1:5173
Frontend — Vercel
- Framework preset: Vite
- Root directory: frontend
- Build command: npm run build
- Output directory: dist
- Environment variable: VITE_API_URL=https://cynbit-scoping-engine.onrender.com
Redeploy affected services after updating environment variables. Never commit secrets or real inquiry data.
Limitations and future work
- Pricing and timelines are illustrative rules-based estimates; USD conversion uses a fixed demo rate.
- The architecture animation is a simulation, not telemetry.
- The free Render filesystem is ephemeral; SQLite demo records are not guaranteed to persist across redeployments.
- Production use would require durable storage, privacy controls, monitored availability, and an authorized CRM integration.
- A future controlled pilot could measure inquiry completion and qualification rates against the existing contact workflow.
Technical report
View the final technical assessment report (PDF)

The report documents the problem, implementation, architecture, testing results and limitations.
Author
Sachin — GitHub: sachinu7705

Phase 2 • Full Stack Developer Intern • 30 December 2026
