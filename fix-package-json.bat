@echo off
echo Fixing package.json files...

:: Backend package.json
(
echo {
echo   "name": "ai-gate-coach-backend",
echo   "version": "1.0.0",
echo   "description": "Backend for AI GATE Coach",
echo   "main": "server.js",
echo   "scripts": {
echo     "start": "node server.js",
echo     "dev": "nodemon server.js"
echo   },
echo   "dependencies": {
echo     "express": "^4.18.2",
echo     "cors": "^2.8.5",
echo     "dotenv": "^16.3.1",
echo     "mongoose": "^7.5.0",
echo     "bcryptjs": "^2.4.3",
echo     "jsonwebtoken": "^9.0.2",
echo     "@google/generative-ai": "^0.1.3",
echo     "express-rate-limit": "^6.10.0",
echo     "helmet": "^7.0.0"
echo   },
echo   "devDependencies": {
echo     "nodemon": "^3.0.1"
echo   }
echo }
) > backend\package.json

:: Frontend package.json
(
echo {
echo   "name": "ai-gate-coach-frontend",
echo   "version": "1.0.0",
echo   "private": true,
echo   "dependencies": {
echo     "react": "^18.2.0",
echo     "react-dom": "^18.2.0",
echo     "react-router-dom": "^6.15.0",
echo     "axios": "^1.5.0",
echo     "react-hot-toast": "^2.4.1",
echo     "react-icons": "^4.11.0",
echo     "chart.js": "^4.4.0",
echo     "react-chartjs-2": "^5.2.0",
echo     "@emotion/react": "^11.11.1",
echo     "@emotion/styled": "^11.11.0",
echo     "@mui/material": "^5.14.5",
echo     "@mui/icons-material": "^5.14.3"
echo   },
echo   "scripts": {
echo     "start": "react-scripts start",
echo     "build": "react-scripts build",
echo     "test": "react-scripts test",
echo     "eject": "react-scripts eject"
echo   },
echo   "devDependencies": {
echo     "react-scripts": "5.0.1"
echo   }
echo }
) > frontend\package.json

echo ? package.json files fixed!
echo.
echo Now run:
echo   cd backend ^&^& npm install
echo   cd ../frontend ^&^& npm install
pause
