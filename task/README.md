# Product API

Express and MongoDB Atlas implementation for the product and user schema tasks.

## Setup

1. Install Node.js, then run `npm install` in this folder.
2. Copy `.env.example` to `.env`.
3. Replace `MONGODB_URI` with your MongoDB Atlas connection string. In Atlas, allow the machine's IP address and create a database user with access to the selected database.
4. To use user file uploads, set the three Cloudinary values shown in `.env.example`.
5. Start the server with `npm run dev` or `npm start`.

The server connects to Atlas before listening. Product documents are stored in the `products` collection in the database named by the connection string. Create a product with `POST /api/products`; confirm it appears in Atlas under that database's `products` collection.

## Product API

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/products` | Create a product |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

Example request body:

```json
{
  "name": "Notebook",
  "price": 4.99,
  "category": "Stationery",
  "stock": 25,
  "availability": "Available"
}
```

`availability` is optional and defaults to `Available`. Its allowed values are `Available` and `Out of Stock`. Product `name` is required, `price` must be at least zero, and `stock` must be numeric.

The `User` model is defined in `models/User.js` with required name and unique required email, an `Admin` or `Member` role, and a default `createdAt` timestamp.

## User profiles

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/users` | Create a user profile |
| GET | `/api/users` | List user profiles |
| GET | `/api/users/:id` | Get a user profile |
| PUT | `/api/users/:id` | Update a user profile |
| DELETE | `/api/users/:id` | Delete a user profile |
| POST | `/api/users/:id/upload` | Upload a profile image |
| DELETE | `/api/users/:id/image` | Delete a profile image |

Profile fields are `name`, `email`, and `role`. Name and email are required;
role defaults to `Member` and may be `Admin` or `Member`.

The upload endpoint accepts a multipart form with one file field named `file`.
Only JPEG, PNG, and WebP files up to 5 MB are accepted. The file is uploaded to
Cloudinary, and its URL and metadata are saved on the user profile.
Uploading another image replaces the existing profile image. Deleting a profile
also removes its stored Cloudinary image when possible.
