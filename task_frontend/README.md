# Task Frontend

React and Vite frontend for the API in `../task`.

## Run locally

1. Start the backend from `D:\practice_html\task` with `npm run dev`.
2. In this folder, run `npm install` once, then `npm run dev`.
3. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The Vite development server proxies `/api` requests to `http://localhost:5001`.
If the backend listens on a different port, copy `.env.example` to `.env.local`
and change `VITE_API_PROXY_TARGET` to the backend URL.

## Features

- View, search, create, update, and delete products.
- Create, list, update, and delete user profiles.
- Upload or replace a JPEG, PNG, or WebP profile image up to 5 MB, or delete an
  existing profile image.

Image uploads require the backend's Cloudinary environment variables. User and
product changes are saved by the backend to MongoDB.
