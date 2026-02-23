@echo off
title Travel CRM - Stopping Servers
color 0C

echo ========================================
echo    TRAVEL CRM - STOPPING SERVERS
echo ========================================
echo.

echo [1/3] Stopping Backend (Port 5000)...
echo.

:: Find and kill processes on port 5000
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
    echo Found process: %%a
    taskkill /F /PID %%a 2>nul
    if !errorlevel! equ 0 (
        echo [OK] Killed process %%a
    ) else (
        echo [FAILED] Could not kill process %%a
    )
)

:: Double check
netstat -ano | findstr :5000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 5000 still in use
) else (
    echo [OK] Backend stopped
)
echo.

echo [2/3] Stopping Frontend (Port 3000)...
echo.

:: Find and kill processes on port 3000
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    echo Found process: %%a
    taskkill /F /PID %%a 2>nul
    if !errorlevel! equ 0 (
        echo [OK] Killed process %%a
    ) else (
        echo [FAILED] Could not kill process %%a
    )
)

:: Double check
netstat -ano | findstr :3000 | findstr LISTENING >nul
if %errorlevel% equ 0 (
    echo [WARNING] Port 3000 still in use
) else (
    echo [OK] Frontend stopped
)
echo.

echo [3/3] Cleanup...
echo.

:: Kill any remaining node processes related to our project (optional)
:: Uncomment if you want aggressive cleanup
:: taskkill /F /IM node.exe 2>nul

echo ========================================
echo    ALL SERVERS STOPPED
echo ========================================
echo.
echo To restart, run: start-all.bat
echo.
timeout /t 3