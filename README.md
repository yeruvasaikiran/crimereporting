# CivicShield — Crime Reporting Frontend

A dark, authoritative React + Vite frontend for a civic crime-reporting portal.

## Tech Stack
- **React 18** + **React Router v6**
- **Vite 5** (build tooling)
- **CSS Modules** (scoped styling)
- **Axios** (API calls)

## Project Structure
```
src/
├── assets/           # Images, icons
├── components/       # Navbar, Sidebar, ComplaintCard
├── context/          # AuthContext (JWT auth state)
├── hooks/            # useAuth
├── pages/            # Login, Register, Dashboard, ReportCrime, TrackComplaint
├── services/         # api.js (Axios instance + API helpers)
├── App.jsx           # Layout shell
├── main.jsx          # Entry point
└── routes.jsx        # Route definitions + guards
```

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your backend URL

# Start dev server
npm run dev

# Build for production
npm run build
```

## API Expectations

The frontend expects a REST backend at `VITE_API_URL` (default: `/api`) with:

| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| POST   | /auth/register        | Register new user         |
| POST   | /auth/login           | Login, returns JWT token  |
| GET    | /auth/me              | Get current user          |
| POST   | /complaints           | File a complaint          |
| GET    | /complaints/mine      | User's complaints         |
| GET    | /complaints/track/:id | Track by complaint ID     |
| GET    | /complaints/:id       | Get single complaint      |
| PUT    | /complaints/:id       | Update complaint          |
| DELETE | /complaints/:id       | Delete complaint          |

## Features
- **JWT Authentication** — Login, Register, Protected routes
- **Dashboard** — Stats cards + complaint grid with mock fallback
- **Report Crime** — 4-step wizard with severity selector, anonymous option
- **Track Complaint** — Search by ID with visual timeline
- **Design** — Dark navy theme, cyan accents, monospaced IDs, Rajdhani display font
