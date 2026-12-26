# Vercel deployment

This directory is the Create React App build root for the linked
`gate-coach-2027-react` Vercel project.

- Install: `npm ci`
- Build: `npm run build`
- Output: `build/`
- The `vercel.json` rewrite sends `/api/*` requests to the existing Render API
  and falls back to `index.html` for React Router routes.

The full UI is built from this folder. The separate Express API continues to
run on the existing Render service.
