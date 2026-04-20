# Tunesphere

Spotify stats and recommendations. Vue 3 + TypeScript + Vite frontend; Netlify Functions for Spotify OAuth. Built with [Bun](https://bun.sh/).

## Prerequisites

- [Bun](https://bun.sh/) 1.1+
- A Spotify developer app (`CLIENT_ID` and `CLIENT_SECRET`)

## Setup

```sh
bun install
```

Create a `.env` file at the repo root:

```env
CLIENT_ID=your_spotify_client_id
CLIENT_SECRET=your_spotify_client_secret
REDIRECT_URL=http://localhost:8888/api/callback
MAIN_URL=http://localhost:8888
```

## Development

```sh
bun run dev
```

This runs `netlify dev`, which serves the Vite frontend and the functions under a single origin (default: `http://localhost:8888`). `/api/*` requests are routed to functions in `netlify/functions/`.

## Build

```sh
bun run build
```

Outputs the frontend to `dist/frontend-build/`.

## Deployment

Deployed via Netlify. Connect this repo to a Netlify site and set the required environment variables (`CLIENT_ID`, `CLIENT_SECRET`, `REDIRECT_URL`, `MAIN_URL`) in the site's settings. Netlify picks up `netlify.toml` and builds with Bun automatically.
