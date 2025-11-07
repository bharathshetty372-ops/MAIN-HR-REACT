# Main HR — React Conversion

This is a React + Vite + Tailwind conversion scaffold for your `main-hr` project.
It replaces static `.html` files with React routes/components and wires basic API hooks.

## Quick start
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Routes
- `/login` — replaces `login.html`
- `/hrdash` — replaces `hrdash.html`

You can add more routes in `src/main.jsx` and create matching pages in `src/pages/`.

## Backend
Update `src/lib/api.js` to point to your real backend base URL. The login form posts to
`/api/auth/login` and the dashboard reads `/api/hr/stats` by default. Adjust to match your server.

## Assets
Put your existing images/videos into:
- `public/images`  (served at `/images/...`)
- `public/videos`  (served at `/videos/...`)
- `public/assets`  (misc static files)

## Converting more HTML pages
1. Create a new file in `src/pages/YourPage.jsx`.
2. Add a route in `src/main.jsx`.
3. Paste your HTML into the JSX, then fix class/style attributes and event handlers.

## Environment variables
- `VITE_API_URL` — optional; overrides the backend URL for API calls.
