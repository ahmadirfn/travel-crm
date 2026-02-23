@echo off
title Travel CRM - Starting System
color 0A

echo ========================================
echo    TRAVEL CRM - STARTING SYSTEM
echo ========================================
echo.
echo Project: C:\Users\User\Desktop\outputs\travel_crm
echo.

:: Check if we're in the right directory
if not exist "backend" (
    echo [ERROR] Backend folder not found!
    echo.
    echo Please run this script from:
    echo C:\Users\User\Desktop\outputs\travel_crm
    echo.
    echo Current directory: %cd%
    pause
    exit /b 1
)

if not exist "frontend" (
    echo [ERROR] Frontend folder not found!
    echo.
    echo Please run this script from:
    echo C:\Users\User\Desktop\outputs\travel_crm
    pause
    exit /b 1
)

:: Check if backend dependencies are installed
if not exist "backend\node_modules" (
    echo [ERROR] Backend dependencies not installed!
    echo.
    echo Please run setup.bat first, or manually run:
    echo   cd backend
    echo   npm install
    pause
    exit /b 1
)

:: Check if frontend dependencies are installed
if not exist "frontend\node_modules" (
    echo [ERROR] Frontend dependencies not installed!
    echo.
    echo Please run setup.bat first, or manually run:
    echo   cd frontend
    echo   npm install
    pause
    exit /b 1
)

echo [1/4] Checking for port conflicts...
echo.

:: Check if port 5000 is already in use
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 5000 is already in use!
    echo Backend may already be running, or another app is using this port.
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "!continue!"=="y" (
        echo.
        echo Cancelled. To stop existing servers, run: stop-all.bat
        pause
        exit /b 1
    )
)

:: Check if port 3000 is already in use
netstat -ano | findstr :3000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 3000 is already in use!
    echo Frontend may already be running, or another app is using this port.
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "!continue!"=="y" (
        echo.
        echo Cancelled. To stop existing servers, run: stop-all.bat
        pause
        exit /b 1
    )
)

echo [OK] Ports are available
echo.

echo [2/4] Starting Backend Server...
echo.
echo Opening backend in a new window...
start "Travel CRM - Backend" cmd /k "cd /d %~dp0backend && color 0B && echo ======================================== && echo    TRAVEL CRM - BACKEND SERVER && echo ======================================== && echo. && echo Starting on http://localhost:5000 && echo. && echo Keep this window open! && echo Press Ctrl+C to stop. && echo. && npm run dev"

echo [OK] Backend starting...
echo Waiting 8 seconds for backend to initialize...
timeout /t 8 /nobreak >nul
echo.

echo [3/4] Starting Frontend Server...
echo.
echo Opening frontend in a new window...
start "Travel CRM - Frontend" cmd /k "cd /d %~dp0frontend && color 0E && echo ======================================== && echo    TRAVEL CRM - FRONTEND SERVER && echo ======================================== && echo. && echo Starting on http://localhost:3000 && echo. && echo Keep this window open! && echo Press Ctrl+C to stop. && echo. && npm run dev"

echo [OK] Frontend starting...
echo Waiting 5 seconds for frontend to initialize...
timeout /t 5 /nobreak >nul
echo.

echo [4/4] Opening Browser...
echo.
echo Opening http://localhost:3000 in your default browser...
timeout /t 3 /nobreak >nul
start http://localhost:3000
echo.

echo ========================================
echo    SYSTEM STARTED SUCCESSFULLY!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Two new windows have opened:
echo   1. Backend (BLUE) - Keep open
echo   2. Frontend (YELLOW) - Keep open
echo.
echo Login Credentials:
echo   Email:    admin@travelagency.com
echo   Password: Admin123!
echo.
echo To stop servers: Run stop-all.bat
echo                  or press Ctrl+C in each window
echo.
echo This window will close in 10 seconds...
timeout /t 10
exit