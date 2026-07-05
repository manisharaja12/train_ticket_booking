# MongoDB Backend Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- MongoDB installed locally OR MongoDB Atlas account

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Setup MongoDB:**
   
   **Option A: Local MongoDB**
   - Install MongoDB Community Server
   - Start MongoDB service
   - Database will be created automatically at: `mongodb://localhost:27017/trainbooking`

   **Option B: MongoDB Atlas (Cloud)**
   - Create account at https://www.mongodb.com/atlas
   - Create a cluster
   - Get connection string
   - Update `.env` file with your connection string

4. **Configure Environment Variables:**
   - Update `backend/.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/trainbooking
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server will run on http://localhost:5000

## Frontend Setup

1. **Navigate to project root:**
   ```bash
   cd ..
   ```

2. **Install frontend dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## Testing the Connection

1. **Backend Health Check:**
   - Visit: http://localhost:5000/api/health
   - Should return: `{"message": "Server is running", "status": "OK"}`

2. **Test Registration:**
   - Go to http://localhost:5173/register
   - Create a new account
   - Check MongoDB for new user document

3. **Test Login:**
   - Go to http://localhost:5173/login
   - Login with created account
   - Should redirect to home page

4. **Test Booking:**
   - Complete a booking flow
   - Check MongoDB for booking document

## MongoDB Collections

The application will create these collections:
- `users` - User accounts
- `bookings` - Train bookings

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Bookings
- `POST /api/bookings` - Create booking (requires auth)
- `GET /api/bookings/my-bookings` - Get user bookings (requires auth)
- `GET /api/bookings/:pnr` - Get booking by PNR

## Troubleshooting

1. **MongoDB Connection Issues:**
   - Ensure MongoDB is running
   - Check connection string in .env
   - Verify network access for Atlas

2. **CORS Issues:**
   - Backend includes CORS middleware
   - Frontend API calls to http://localhost:5000

3. **Authentication Issues:**
   - Check JWT_SECRET in .env
   - Verify token storage in localStorage

## Production Deployment

1. **Environment Variables:**
   - Set production MongoDB URI
   - Use strong JWT secret
   - Configure proper CORS origins

2. **Security:**
   - Enable MongoDB authentication
   - Use HTTPS
   - Implement rate limiting