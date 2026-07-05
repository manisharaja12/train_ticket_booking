@echo off
echo Starting Train Booking Backend...
echo.

cd backend

echo Installing dependencies...
call npm install

echo.
echo Testing database connection...
node test-db.js

echo.
echo Starting server...
npm run dev