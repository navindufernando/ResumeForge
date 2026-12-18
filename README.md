# ResumeForge

ResumeForge is a full-stack resume builder. Create an account, build and edit resumes, preview changes, choose a color theme, and print or save a resume as a PDF.

## Features

- Account registration and login
- Resume dashboard with create, edit, and delete actions
- Profile, contact, work experience, education, skills, projects, certifications, languages, and interests sections
- Live resume preview and selectable accent colors
- Profile image uploads
- Browser print and PDF export

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm
- MongoDB database, local or hosted

## Setup

### Backend

```sh
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and set `MONGO_URI` to your MongoDB connection string and `JWT_SECRET` to a long, unique random value. Keep `.env` private; it is ignored by Git.

The frontend expects the API at `http://localhost:8000`. Keep `PORT=8000` in the backend environment, or update `BASE_URL` in `frontend/resumeforge/src/utils/apiPaths.js` to match your backend port. `CORS_ORIGIN` should match the frontend origin, usually `http://localhost:5173`.

Start the backend:

```sh
npm run dev
```

The API will be available at `http://localhost:8000`.

### Frontend

In another terminal:

```sh
cd frontend/resumeforge
npm install
npm run dev
```

Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

## Production build

Build the frontend bundle:

```sh
cd frontend/resumeforge
npm run build
```

Run the frontend lint checks:

```sh
npm run lint
```

Start the backend in production with:

```sh
cd backend
npm start
```
