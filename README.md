# Cynbit Interactive Scoping & Architecture Engine

An independent full-stack prototype developed for the
Cynbit Full Stack Developer Internship technical assessment.

<img width="1355" height="594" alt="1" src="https://github.com/user-attachments/assets/54df886b-e564-4b17-b509-bfcfa82bb6e2" />

## Overview

The application helps prospective clients configure project
requirements, visualize proposed system architecture, estimate
budgets and timelines, and generate technical project briefs.

## Features

- Interactive project scoping
- AI automation, SaaS and cloud security tracks
- Dynamic system architecture visualization
- Continuous simulated data flow
- Budget and timeline estimation
- Recommended technology stack
- Shareable project configuration URLs
- Technical PDF and JSON exports
- SQLite-based demo inquiry storage

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Visualization | React Flow |
| Styling | CSS |
| Backend | Python, Flask |
| Database | SQLite |
| PDF Export | jsPDF |
| Testing | Pytest, ESLint |

## Local Installation

### Backend

\`\`\`bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
\`\`\`

Backend: http://127.0.0.1:5050

### Frontend

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

Frontend: http://localhost:5173

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Health check |
| POST | /api/estimate | Estimation and architecture |
| POST | /api/leads | Save demo inquiry |

## Testing Results

- Backend automated tests: 24/24 passed
- ESLint: 0 errors
- Production build: successful
- NPM audit: 0 reported vulnerabilities
- Main JavaScript bundle: reduced from 886.72 KB to 488.99 KB
- Bundle reduction: approximately 44.85%

## Security Controls

- Server-side input validation
- Restricted CORS
- API rate limiting
- Parameterized SQL queries
- HTTP security headers
- Request payload size restriction

## Disclaimer

This is an independent assessment prototype, not an official
Cynbit product. Pricing is illustrative, architecture components
are proposed, and network traffic animations are simulated.
Demo inquiries are not sent to Cynbit.
