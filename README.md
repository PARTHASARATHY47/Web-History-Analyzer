# Web History Analyzer

[![Python](https://img.shields.io/badge/python-3.11-blue?logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.136.1-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?logo=postgresql)](https://www.postgresql.org/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](LICENSE)

## Project Overview

Web History Analyzer is a full-stack web application for analyzing the structure of any website URL. The app loads webpages with Playwright, extracts HTML content, builds an interactive DOM tree, calculates metadata statistics, stores snapshots in PostgreSQL, and enables history browsing and snapshot comparison.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Database](#database)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [License](#license)
- [Author](#author)

## Features

- Analyze any website URL
- Load webpages using Playwright
- Extract complete HTML source
- Generate interactive DOM tree structure
- Display webpage metadata summary
- Store webpage snapshots in PostgreSQL
- Maintain a searchable analysis history
- Reload previous snapshots from history
- Compare two webpage versions
- Highlight differences in:
  - Buttons
  - Links
  - Forms
  - Tables
  - Sections

## Architecture

The application is separated into two main layers:

- **Backend**: FastAPI service that manages webpage analysis, HTML extraction, metadata generation, DOM tree creation, snapshot persistence, history queries, and comparison logic.
- **Frontend**: React + Vite app that provides an interactive UI for entering URLs, displaying analyzed data, browsing history, and comparing saved snapshots.

### Workflow

1. User enters a URL in the React UI.
2. Frontend posts the URL to the backend `/analyze` endpoint.
3. Backend loads the page using Playwright and extracts HTML.
4. Metadata and DOM tree are generated.
5. Snapshot is stored in PostgreSQL.
6. Results are displayed in the React UI.
7. Users can view past snapshots in `/history`.
8. Users can compare two snapshots using the `/compare/{id1}/{id2}` endpoint.

## Tech Stack

- Backend:
  - Python
  - FastAPI
  - SQLAlchemy
  - PostgreSQL
  - Playwright
  - BeautifulSoup4
  - Pydantic
  - Uvicorn
  - python-dotenv
- Frontend:
  - React.js
  - Axios
  - Vite

## Repository Structure

```
backend/
frontend/
```

### Backend Structure

```
backend/app/
├── api/
│   ├── analyze.py
│   ├── history.py
│   └── compare.py
├── database/
│   ├── db.py
│   └── connection.py
├── models/
│   └── snapshot_model.py
├── services/
│   ├── playwright_service.py
│   ├── parser_service.py
│   └── metadata_service.py
└── main.py
```

### Frontend Structure

```
frontend/src/
├── pages/
│   ├── Home.jsx
│   └── History.jsx
├── components/
│   ├── UrlInput.jsx
│   ├── HtmlTree.jsx
│   ├── SummaryPanel.jsx
│   └── WebView.jsx
├── api/
│   └── axios.js
```

## Installation

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
playwright install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Environment Configuration

Create a `.env` file in `backend/` with the following content:

```env
DATABASE_URL=postgresql://username:password@localhost:5432/web_history
```

Replace `username`, `password`, `localhost`, and `web_history` with your PostgreSQL credentials and database name.

## Running Locally

### Start Backend

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

## Database

The backend persists analyzed snapshots in PostgreSQL using SQLAlchemy. Each snapshot stores:

- URL
- Page title
- Raw HTML
- Metadata JSON
- DOM tree JSON
- Creation timestamp

## API Endpoints

### `GET /`

Simple health/readiness endpoint.

### `POST /analyze`

Analyze a URL and save a snapshot.

Request body:

```json
{
  "url": "https://example.com"
}
```

### `GET /history`

Retrieve a list of historical snapshots.

Response fields include:

- `id`
- `url`
- `title`
- `metadata`
- `created_at`

### `GET /history/{snapshot_id}`

Fetch a single snapshot by ID.

Response fields include:

- `raw_html`
- `metadata`
- `dom_tree`
- `created_at`

### `GET /compare/{id1}/{id2}`

Compare two snapshots and return differences in:

- buttons
- links
- forms
- tables
- sections

## Screenshots

Add screenshots of the UI and analysis results to the `screenshots/` folder. Example screenshot entries:

- `screenshots/home-page.png`
- `screenshots/history-page.png`
- `screenshots/compare-page.png`

> Note: The repository currently contains a placeholder `.gitkeep` file in `screenshots/`.

## Future Enhancements

- Add authentication/login support
- Add snapshot tagging and notes
- Add export/import for snapshots
- Add diff visualization for HTML changes
- Add real-time analysis progress updates
- Add support for scheduled webpage monitoring
- Add tests for backend and frontend

## License

This project is released under the MIT License.

## Author

- PARTHASARATHY47
- GitHub: [https://github.com/PARTHASARATHY47](https://github.com/PARTHASARATHY47)
