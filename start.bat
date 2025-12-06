@echo off
title Network TicTacToe Launcher
color 0A

echo ==============================================
echo       Network TicTacToe - Auto Launcher
echo ==============================================
echo.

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
echo ==============================================
echo Starting Backend and Frontend...
echo ==============================================

start "Backend" cmd /k "cd server && node server.js"
start "Frontend" cmd /k "cd client && npm run dev"

echo.
echo All services started successfully!
echo.
pause
