# Architecture Overview

## Web History Analyzer

Web History Analyzer is built as a full-stack application with a Python backend and React frontend.

### Backend

- **FastAPI** serves the HTTP API.
- **Playwright** loads and renders webpages, then extracts HTML content.
- **BeautifulSoup4** parses the HTML and generates metadata and DOM structure.
- **SQLAlchemy** maps snapshot records to PostgreSQL.
- **Pydantic** validates request payloads and response data.
- **Uvicorn** runs the ASGI application.
- **python-dotenv** loads environment variables from `.env`.

### Frontend

- **React** builds the UI.
- **Vite** handles development tooling and bundling.
- **Axios** sends API requests to the backend.

### Data Flow

1. The user submits a URL from the React app.
2. The frontend posts the URL to `/analyze`.
3. Backend loads the page using Playwright.
4. HTML is extracted and parsed for DOM structure and metadata.
5. Snapshot data is saved in PostgreSQL.
6. The frontend displays snapshot results and history.

### Snapshot Storage

Each snapshot includes:
- URL
- Title
- Raw HTML
- Metadata JSON
- DOM tree JSON
- Timestamp

### Comparison

Two stored snapshots can be compared using the `/compare/{id1}/{id2}` endpoint, which highlights changes in buttons, links, forms, tables, and sections.
