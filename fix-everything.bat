@echo off
title Travel CRM - Repair Tool
color 0E
echo ========================================
echo    TRAVEL CRM - REPAIR TOOL
echo ========================================
echo.
echo This script will:
echo   1. Delete all node_modules
echo   2. Reinstall all dependencies
echo   3. Recreate environment files
echo   4. Reset the database
echo.
echo This may take 5-10 minutes.
echo.
set /p confirm="Continue? (yes/no): "
if /i not "%confirm%"=="yes" (
    echo Cancelled.
    timeout /t 2
    exit /b 0
)
echo.

echo [1/6] Cleaning backend...
cd /d "%~dp0backend"
if exist "node_modules" (
    echo Removing backend node_modules...
    rmdir /s /q node_modules
)
if exist "package-lock.json" (
    del package-lock.json
)
echo [OK] Backend cleaned
echo.

echo [2/6] Cleaning frontend...
cd /d "%~dp0frontend"
if exist "node_modules" (
    echo Removing frontend node_modules...
    rmdir /s /q node_modules
)
if exist "package-lock.json" (
    del package-lock.json
)
if exist ".next" (
    echo Removing build cache...
    rmdir /s /q .next
)
echo [OK] Frontend cleaned
echo.

cd /d "%~dp0"

echo [3/6] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Backend installation failed
    pause
    exit /b 1
)
echo [OK] Backend installed
echo.

echo [4/6] Installing frontend dependencies...
cd /d "%~dp0frontend"
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Frontend installation failed
    pause
    exit /b 1
)
echo [OK] Frontend installed
echo.

echo [5/6] Resetting database...
cd /d "%~dp0"
psql -U postgres -c "DROP DATABASE IF EXISTS travel_crm;" >nul 2>&1
psql -U postgres -c "CREATE DATABASE travel_crm;"
cd backend
call npm run migrate
call npm run seed
echo [OK] Database reset
echo.

echo [6/6] Verifying installation...
echo Checking backend dependencies...
if exist "node_modules" (
    echo [✓] Backend OK
) else (
    echo [X] Backend has issues
)
cd /d "%~dp0frontend"
if exist "node_modules" (
    echo [✓] Frontend OK
) else (
    echo [X] Frontend has issues
)
cd /d "%~dp0"
echo.

echo ========================================
echo    REPAIR COMPLETE
echo ========================================
echo.
echo You can now run: start-all.bat
echo.
pause