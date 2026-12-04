# Admin Console

React frontend for the Express API in `../backend_day6`.

## Run locally

1. Configure `backend_day6/.env` with a valid `MONGODB_URI`, then run `npm run dev` from `backend_day6`.
2. Run `npm run dev` from `frontend`.
3. Open the Vite URL (normally `http://localhost:5173`).

The frontend calls `http://localhost:5001/api/admins` by default. To use a different backend URL, set `VITE_API_URL` in `frontend/.env.local` and restart Vite.

The console lists, searches, creates, updates, and deletes administrators. New accounts require a name, email, and password. When editing an account, leave the password blank to keep the current password.
