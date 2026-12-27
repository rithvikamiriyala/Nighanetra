# Nighanetra

> "The Eye That Never Closes"

A digital hotel guest registry and police intelligence portal built for Rangareddy District, Telangana. Nighanetra replaces manual paper guest registers with a centralized web platform connecting registered hotels, law enforcement, and district administrators.

## Overview

Nighanetra enables hotels to digitally log guest check-ins, automatically cross-checks guest IDs against a watchlist, generates tamper-evident integrity hashes for records, and gives law enforcement real-time search and alert capabilities across the hotel network.

## Features

- **Hotel Portal**
  - Dashboard with total records, active check-ins, check-outs, and alert counts
  - Guest registration form capturing guest details, ID type/number, room assignment, vehicle number, and check-in date
  - Searchable guest registry table with integrity hash display
  - Automatic watchlist alert banner when a flagged ID checks in
- **Police Portal**
  - District-wide real-time guest search by name, ID number, phone number, or hotel
  - Watchlist alerts view with detailed guest/location profile modal and dispatch workflow
  - Network-wide hotel directory showing active guests and total records per hotel
- **Admin Portal**
  - System-wide analytics covering total network nodes (hotels), guest records, active guests, and watchlist alerts
  - Overview of all connected hotels and their activity counts
- **Role-Based Access Control**
  - JWT-authenticated API endpoints scoped by role (`hotel`, `police`, `admin`)
  - Protected frontend routes tailored to each role's workspace

## Tech Stack

### Frontend
- React 19
- Vite 8
- Tailwind CSS 4
- React Router 7
- Axios
- Framer Motion
- Lucide React

### Backend
- Node.js
- Express 5
- JSON Web Tokens (`jsonwebtoken`)
- CORS & `dotenv`
- PostgreSQL (`pg`) schema and seed support

## Project Structure

```text
nighanetra/
├── backend/
│   ├── server.js          # Express API server (in-memory runtime data)
│   ├── db.js              # PostgreSQL connection pool configuration
│   ├── seed.js            # PostgreSQL schema creation and seed script
│   ├── generateData.js    # Generates synthetic guest records
│   ├── demo_guests.json   # Sample guest dataset (200 records)
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── SidebarLayout.jsx
    │   ├── pages/
    │   │   ├── LandingPage.jsx
    │   │   ├── Login.jsx
    │   │   ├── HotelDashboard.jsx
    │   │   ├── AddGuest.jsx
    │   │   ├── GuestRecords.jsx
    │   │   ├── PoliceDashboard.jsx
    │   │   ├── WatchlistAlerts.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   └── AllHotels.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/login` | Public | Authenticates a user and returns a JWT token and role |
| `GET` | `/api/hotel/dashboard` | `hotel` | Returns hotel info, summary stats, and recent guests |
| `POST` | `/api/hotel/guests` | `hotel` | Registers a new guest and checks against the watchlist |
| `GET` | `/api/hotel/guests` | `hotel` | Lists all guest records for the hotel |
| `GET` | `/api/police/search` | `police`, `admin` | Searches guest records across all hotels |
| `GET` | `/api/police/alerts` | `police`, `admin` | Returns watchlist alerts sorted newest first |
| `GET` | `/api/admin/stats` | `admin` | Returns system-wide network statistics |
| `GET` | `/api/admin/hotels` | `admin`, `police` | Lists all hotels with record and active guest counts |

## Getting Started

### Prerequisites
- Node.js (v18 or later recommended)
- npm
- PostgreSQL (optional, only if running the database seed script)

### Backend Setup

```bash
cd backend
npm install
```

Configure environment variables in `backend/.env` as needed:
- `PORT` — API server port (defaults to `5000`)
- `JWT_SECRET` — Secret key used for signing JWT tokens
- `DATABASE_URL` — PostgreSQL connection string (for `seed.js`)

Start the backend server:

```bash
node server.js
```

To regenerate the sample dataset:

```bash
node generateData.js
```

To initialize the PostgreSQL schema with sample tables and records:

```bash
node seed.js
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Notes

- The current `backend/server.js` runs with in-memory data loaded from `demo_guests.json`, so newly added guests and alerts reset when the server restarts.
- Integrity hashes and dispatch notifications are currently simulated for demonstration purposes.
- Frontend API requests currently target the deployed backend URL; update the Axios request URLs if pointing to a local backend instance.
