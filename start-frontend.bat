@echo off
title Travel CRM - Frontend Server
color 0E

echo ========================================
echo    TRAVEL CRM - FRONTEND SERVER
echo ========================================
echo.

:: Navigate to frontend directory
cd /d "%~dp0frontend"

:: Check if in correct directory
if not exist "package.json" (
    echo [ERROR] Cannot find frontend package.json
    echo.
    echo Expected location:
    echo C:\Users\User\Desktop\outputs\travel_crm\frontend
    echo.
    echo Current location: %cd%
    echo.
    pause
    exit /b 1
)

:: Check if node_modules exists
if not exist "node_modules" (
    echo [ERROR] Dependencies not installed!
    echo.
    echo Please run one of these:
    echo   1. Run setup.bat from project root
    echo   2. Or run: npm install
    echo.
    pause
    exit /b 1
)

:: Check if .env.local exists
if not exist ".env.local" (
    echo [WARNING] .env.local file not found!
    echo.
    if exist ".env.local.example" (
        echo Creating .env.local from example...
        copy .env.local.example .env.local >nul
        echo [OK] .env.local created with default settings
    ) else (
        echo Creating default .env.local...
        echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > .env.local
        echo [OK] .env.local created
    )
    echo.
)

:: Check if port 3000 is in use
echo Checking port 3000...
netstat -ano | findstr :3000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo.
    echo [WARNING] Port 3000 is already in use!
    echo.
    echo Another application or instance is using port 3000.
    echo.
    echo Options:
    echo   1. Stop the other application
    echo   2. Run: stop-all.bat
    echo   3. Find and kill the process manually
    echo.
    echo Current processes on port 3000:
    netstat -ano | findstr :3000
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "!continue!"=="y" (
        exit /b 1
    )
)

:: Check if backend is running
echo.
echo Checking if backend is running...
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% neq 0 (
    echo.
    echo [WARNING] Backend doesn't appear to be running!
    echo.
    echo The frontend needs the backend to work properly.
    echo.
    echo Please start the backend first:
    echo   Run: start-backend.bat
    echo   Or: start-all.bat
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "!continue!"=="y" (
        exit /b 1
    )
)

echo.
echo ========================================
echo Starting Frontend Server...
echo ========================================
echo.
echo Server will run on: http://localhost:3000
echo API connects to:    http://localhost:5000/api
echo.
echo Keep this window open while using the application!
echo Press Ctrl+C to stop the server.
echo.
echo Note: First build may take 30-60 seconds
echo Browser will auto-reload when ready
echo.
echo Logs will appear below:
echo ----------------------------------------
echo.

:: Start the server
npm run dev

:: This line runs if server stops
echo.
echo ========================================
echo Server stopped.
echo ========================================
pause