# Travlo Backend

A Node.js Express backend for a travel website with JWT authentication, MongoDB, Multer for image uploads, Stripe payment integration, and robust error handling.

## Features

- JWT authentication
- Paginated/filterable travel plans API
- Multer image upload
- Stripe payment gateway
- Global error handler
- Production-ready structure

## Folder Structure

- `app.js` - Main Express app
- `db.js` - MongoDB connection
- `controllers/` - Route logic
- `models/` - Mongoose schemas
- `routes/` - API routes
- `services/` - Utilities (auth, error handler, pagination)

## Setup

1. Install dependencies:
   ```bash
   npm install express mongoose jsonwebtoken bcryptjs multer morgan helmet cors stripe dotenv nodemon
   ```
2. Create a `.env` file with:
   ```env
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   STRIPE_SECRET_KEY=your_stripe_key
   CLIENT_URL=http://localhost:3000
   NODE_ENV=development
   ```
3. Start server:
   ```bash
   npx nodemon app.js
   ```

## API Endpoints

- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `GET /api/plans` - List plans (paginated, filterable)
- `POST /api/plans` - Create plan (with image upload)
- `POST /api/payment/create-checkout-session` - Stripe checkout (auth required)

## Notes

- Images are stored in `/uploads`.
- Replace placeholder Stripe logic with real plan lookup.
