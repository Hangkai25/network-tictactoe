@echo off
title Network TicTacToe - Dev Launcher
color 0A

echo ===========================================
echo     Network TicTacToe - Local Launcher
echo ===========================================
echo.

echo Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js not found. Please install Node.js first.
    pause
    exit /b
)

echo Checking backend dependencies...
if not exist server\node_modules (
    echo Installing backend dependencies...
    cd server
    call npm install
    cd ..
) else (
    echo Backend dependencies OK.
)

echo Checking frontend dependencies...
if not exist client\node_modules (
    echo Installing frontend dependencies...
    cd client
    call npm install
    cd ..
) else (
    echo Frontend dependencies OK.
)

echo.
echo ===========================================
echo Starting backend (Node.js WebSocket server)
echo ===========================================
start "Backend" cmd /k "cd server && node server.js"

echo.
echo ===========================================
echo Starting frontend (Vite + React)
echo ===========================================
start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo Local environment started!
echo Open http://localhost:5173 to begin.
echo.
pause
