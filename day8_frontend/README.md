# Day 8 Frontend

A small frontend for the `day8_backend` authentication and role-based API.

## Run locally

1. Start the backend in `day8_backend` with `npm run dev`.
2. Start this frontend with `npm run dev`.
3. Open `http://127.0.0.1:5173`.

The built-in Node server proxies `/api` requests to `http://localhost:5001`. Set `BACKEND_PORT` if the backend uses another port.

Register and sign in from the page, then use the protected-route buttons to check profile, member, and admin access. The role selector is available on sign-up and sign-in. Admin sign-up requires `ADMIN_INVITE_CODE` to be set in `day8_backend/.env`; sign-in checks that the selected role matches the role stored in MongoDB. Signed-in admins can also create accounts and select either role from the admin panel.
