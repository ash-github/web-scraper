# Web Scraper Tool

This is a simple tool that scrapes company information from the web using a search query.

## How it works

- Enter a search like “AI startups in India”
- Tool fetches top results and visits sites
- It extracts basic details like title and URL

## Tech Stack

- React (frontend)
- Node.js + Express + Puppeteer (backend)

## Setup Instructions

### Backend

```bash
cd backend
npm install
node index.js
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Sample Output

See `output/result.json` for an example of data.

## Notes

- Still basic — only grabs page title and URL
- Contact email logic is placeholder for now