@echo off
title Travel CRM - Database Reset
color 0C
echo ========================================
echo    TRAVEL CRM - DATABASE RESET
echo ========================================
echo.
echo WARNING: This will DELETE ALL DATA!
echo.
echo This includes:
echo   - All customers
echo   - All bookings
echo   - All users (except defaults)
echo   - All audit logs
echo.
echo Sample data will be restored.
echo.
set /p confirm="Type YES to confirm: "
if /i not "%confirm%"=="YES" (
    echo.
    echo Cancelled. No changes made.
    timeout /t 2
    exit /b 0
)
echo.
echo [1/4] Dropping existing database...
psql -U postgres -c "DROP DATABASE IF EXISTS travel_crm;"
if %errorlevel% neq 0 (
    echo [ERROR] Could not drop database
    echo Make sure PostgreSQL is running and you entered the correct password
    pause
    exit /b 1
)
echo [OK] Database dropped
echo.

echo [2/4] Creating fresh database...
psql -U postgres -c "CREATE DATABASE travel_crm;"
if %errorlevel% neq 0 (
    echo [ERROR] Could not create database
    pause
    exit /b 1
)
echo [OK] Database created
echo.

echo [3/4] Running migrations...
cd /d "%~dp0backend"
call npm run migrate
if %errorlevel% neq 0 (
    echo [ERROR] Migration failed
    pause
    exit /b 1
)
echo [OK] Tables created
echo.

echo [4/4] Seeding sample data...
call npm run seed
if %errorlevel% neq 0 (
    echo [ERROR] Seeding failed
    pause
    exit /b 1
)
echo [OK] Sample data loaded
echo.

cd ..
echo ========================================
echo    DATABASE RESET COMPLETE
echo ========================================
echo.
echo Login with:
echo   admin@travelagency.com / Admin123!
echo.
pause