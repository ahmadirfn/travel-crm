@echo off
title Travel CRM - Backend Server
color 0B

echo ========================================
echo    TRAVEL CRM - BACKEND SERVER
echo ========================================
echo.

:: Navigate to backend directory
cd /d "%~dp0backend"

:: Check if in correct directory
if not exist "package.json" (
    echo [ERROR] Cannot find backend package.json
    echo.
    echo Expected location:
    echo C:\Users\User\Desktop\outputs\travel_crm\backend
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

:: Check if .env exists
if not exist ".env" (
    echo [WARNING] .env file not found!
    echo.
    if exist ".env.example" (
        echo Creating .env from .env.example...
        copy .env.example .env >nul
        echo.
        echo [ACTION REQUIRED] Please edit .env file:
        echo   1. Open: backend\.env
        echo   2. Set your PostgreSQL password
        echo   3. Save and close
        echo   4. Run this script again
        echo.
        start notepad .env
        pause
        exit /b 1
    ) else (
        echo [ERROR] .env.example not found!
        echo Cannot create .env file.
        pause
        exit /b 1
    )
)

:: Check if port 5000 is in use
echo Checking port 5000...
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo.
    echo [WARNING] Port 5000 is already in use!
    echo.
    echo Another application or instance is using port 5000.
    echo.
    echo Options:
    echo   1. Stop the other application
    echo   2. Run: stop-all.bat
    echo   3. Find and kill the process manually
    echo.
    echo Current processes on port 5000:
    netstat -ano | findstr :5000
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "!continue!"=="y" (
        exit /b 1
    )
)

:: Check PostgreSQL connection (optional but helpful)
echo.
echo Checking PostgreSQL connection...
psql -U postgres -d travel_crm -c "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [WARNING] Cannot connect to PostgreSQL database!
    echo.
    echo Possible issues:
    echo   1. PostgreSQL service not running
    echo   2. Database 'travel_crm' doesn't exist
    echo   3. Wrong password in .env file
    echo.
    echo To fix:
    echo   1. Start PostgreSQL: net start postgresql-x64-14
    echo   2. Check .env file password
    echo   3. Verify database exists: psql -U postgres -c "\l"
    echo.
    set /p continue="Try to start anyway? (y/n): "
    if /i not "!continue!"=="y" (
        exit /b 1
    )
)

echo.
echo ========================================
echo Starting Backend Server...
echo ========================================
echo.
echo Server will run on: http://localhost:5000
echo.
echo Keep this window open while using the application!
echo Press Ctrl+C to stop the server.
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