# QuickBite Food Ordering System

ITUE301 Advanced Web Development Frameworks, Set A. React frontend, Express.js backend, MongoDB with Mongoose.

## Run the backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm start
```

Set `MONGO_URI`, `PORT`, and `JWT_SECRET` in `backend/.env`. MongoDB must be running locally or the URI may point to MongoDB Atlas.

To insert sample restaurants for the live Restaurants page, run `npm run seed` from the `backend` folder after MongoDB is available.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The backend runs at `http://localhost:5000` by default.

## API endpoints

- `POST /api/v1/auth/login`
- `GET /api/v1/restaurants`
- `POST /api/v1/orders` (Bearer token required)
- `GET /api/v1/orders` (Bearer token required)
- `PATCH /api/v1/orders/:id/status` (Bearer token required)

Collections are exactly `Customer`, `Restaurant`, and `Order`. Never commit the real `.env`; `.env.example` is included for setup.
