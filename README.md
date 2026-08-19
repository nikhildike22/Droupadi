# droupadi Business Website

A MERN stack website for a client with multiple businesses:

- Function lawn for weddings, birthdays, and other events
- Hotel room stay enquiries
- Brick kiln and brick supply enquiries

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    models/
    routes/
    server.js
frontend/
  src/
    components/
    data/
    pages/
    services/
```

## Setup

Install all dependencies:

```bash
npm run install-all
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Run frontend and backend together:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## API

`POST /api/enquiries`

Creates an enquiry for function lawn, hotel, or brick supply.
