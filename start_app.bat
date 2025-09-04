@echo off
echo Starting Service Provider Application...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Navigate to backend directory and start backend server
echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0service_backend && node server.js"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Navigate to frontend directory and start frontend server
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0service_frontend && npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173 (default Vite port)
echo.
echo Press any key to close this window...
pause >nul