# OTT Streaming Platform

A production-ready Netflix-inspired OTT platform with React, Tailwind CSS, Redux Toolkit, Express, MongoDB Atlas, JWT authentication, bcrypt password hashing, Cloudinary media upload support, personalized profiles, watch progress, favorites, search, recommendations, and an admin dashboard.

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Copy environment files:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

3. Fill in MongoDB Atlas, JWT, and Cloudinary values in `server/.env`.

4. Run both apps:

```bash
npm run dev
```

Client: `http://localhost:5173`

Server: `http://localhost:5000`

## Demo Access

When the backend is not running, the frontend uses local demo auth so the UI remains explorable.

- User: any email/password with 6+ characters
- Admin UI route: `/admin`

For real backend admin access, set a user's `role` to `admin` in MongoDB.
