# PCMC Civic Portal

Modern government portal for Pimpri Chinchwad Municipal Corporation — built with React, Vite, Tailwind CSS, Framer Motion, and React Router.

## Features

- Full responsive UI (mobile, tablet, desktop)
- 11 routed pages with shared layout
- Dark mode, font size controls (A+/A/A-), EN/Marathi language toggle
- Hero slider, services grid, officials section
- Complaint form with validation and mock API
- Floating chatbot widget
- Search and filter on Projects & News
- Toast notifications, page transitions, skeleton loaders
- Backend-ready API layer (`src/services/api.js`) and MongoDB schema reference (`server/schemas/`)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Environment

Create `.env` when connecting to a real backend:

```
VITE_API_URL=http://localhost:5000/api
```

Without `VITE_API_URL`, complaints use a simulated API with generated IDs.

## Project Structure

```
src/
├── components/   # Header, Footer, Hero, Services, Officials, Chatbot, Forms, Common
├── pages/        # All 11 pages
├── layouts/      # MainLayout
├── routes/       # AppRoutes
├── context/      # AppContext (theme, font, language)
├── services/     # Axios API
└── utils/        # Constants, validation
```

## Tech Stack

- React 18 + Vite 5
- Tailwind CSS 4
- React Router DOM 6
- Framer Motion
- Axios + react-hot-toast
# shalinitai
# shalinitai
# shalinitai
