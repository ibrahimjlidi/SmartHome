@echo off
REM Smart Home Setup Script for Windows

echo.
echo 🏠 Smart Home IoT Platform - Windows Setup
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✓ Node.js version: %NODE_VERSION%
echo ✓ npm version: %NPM_VERSION%
echo.

REM Backend Setup
echo 📦 Setting up Backend...
cd backend
echo Installing backend dependencies...
call npm install

if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
)

echo ✓ Backend setup complete!
echo.

REM Frontend Setup
cd ..\frontend
echo 📦 Setting up Frontend...
echo Installing frontend dependencies...
call npm install

echo ✓ Frontend setup complete!
echo.

echo ==========================================
echo ✨ Setup Complete!
echo.
echo To start the project:
echo.
echo 1. Make sure MongoDB is running
echo.
echo 2. In one terminal, start the backend:
echo    cd backend
echo    node src\server.js
echo.
echo 3. In another terminal, start the frontend:
echo    cd frontend
echo    npx vite
echo.
echo 4. Open your browser to http://localhost:5173
echo.
echo For more details, see README.md
echo.
pause
