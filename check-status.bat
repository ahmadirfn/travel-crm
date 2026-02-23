@echo off
title Travel CRM - System Status
color 0B

echo ========================================
echo    TRAVEL CRM - SYSTEM STATUS
echo ========================================
echo.
echo Project: C:\Users\User\Desktop\outputs\travel_crm
echo Current: %cd%
echo Time:    %date% %time%
echo.

echo [CHECK 1/7] Node.js Installation
echo ----------------------------------------
where node >nul 2>&1
if %errorlevel% equ 0 (
    node --version
    echo [✓] Node.js is installed
) else (
    echo [✗] Node.js NOT found
    echo Install from: https://nodejs.org/
)
echo.

echo [CHECK 2/7] PostgreSQL Installation
echo ----------------------------------------
where psql >nul 2>&1
if %errorlevel% equ 0 (
    psql --version
    echo [✓] PostgreSQL is installed
) else (
    echo [✗] PostgreSQL NOT found
    echo Install from: https://www.postgresql.org/
)
echo.

echo [CHECK 3/7] Backend Status
echo ----------------------------------------
if exist "backend" (
    echo [✓] Backend folder exists
    
    if exist "backend\node_modules" (
        echo [✓] Dependencies installed
    ) else (
        echo [✗] Dependencies NOT installed
        echo Fix: cd backend ^&^& npm install
    )
    
    if exist "backend\.env" (
        echo [✓] .env file exists
    ) else (
        echo [✗] .env file missing
        echo Fix: copy backend\.env.example backend\.env
    )
    
    netstat -ano | findstr :5000 | findstr LISTENING >nul
    if %errorlevel% equ 0 (
        echo [✓] Backend RUNNING on port 5000
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
            echo     PID: %%a
        )
    ) else (
        echo [✗] Backend NOT running
        echo Fix: start-backend.bat
    )
) else (
    echo [✗] Backend folder NOT found
)
echo.

echo [CHECK 4/7] Frontend Status
echo ----------------------------------------
if exist "frontend" (
    echo [✓] Frontend folder exists
    
    if exist "frontend\node_modules" (
        echo [✓] Dependencies installed
    ) else (
        echo [✗] Dependencies NOT installed
        echo Fix: cd frontend ^&^& npm install
    )
    
    if exist "frontend\.env.local" (
        echo [✓] .env.local file exists
    ) else (
        echo [✗] .env.local file missing
        echo Fix: copy frontend\.env.local.example frontend\.env.local
    )
    
    netstat -ano | findstr :3000 | findstr LISTENING >nul
    if %errorlevel% equ 0 (
        echo [✓] Frontend RUNNING on port 3000
        for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
            echo     PID: %%a
        )
    ) else (
        echo [✗] Frontend NOT running
        echo Fix: start-frontend.bat
    )
) else (
    echo [✗] Frontend folder NOT found
)
echo.

echo [CHECK 5/7] Database Status
echo ----------------------------------------
sc query postgresql-x64-14 2>nul | findstr "RUNNING" >nul
if %errorlevel% equ 0 (
    echo [✓] PostgreSQL service RUNNING (v14)
) else (
    sc query postgresql-x64-15 2>nul | findstr "RUNNING" >nul
    if %errorlevel% equ 0 (
        echo [✓] PostgreSQL service RUNNING (v15)
    ) else (
        sc query postgresql-x64-16 2>nul | findstr "RUNNING" >nul
        if %errorlevel% equ 0 (
            echo [✓] PostgreSQL service RUNNING (v16)
        ) else (
            echo [✗] PostgreSQL service NOT running
            echo Fix: net start postgresql-x64-14
        )
    )
)

psql -U postgres -d travel_crm -c "SELECT 1;" >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] Database 'travel_crm' accessible
) else (
    echo [✗] Cannot access database 'travel_crm'
    echo Fix: Run setup.bat
)
echo.

echo [CHECK 6/7] Port Availability
echo ----------------------------------------
echo Port 5000 (Backend):
netstat -ano | findstr :5000
if %errorlevel% neq 0 (
    echo     [Available]
)

echo.
echo Port 3000 (Frontend):
netstat -ano | findstr :3000
if %errorlevel% neq 0 (
    echo     [Available]
)
echo.

echo [CHECK 7/7] Quick Actions
echo ----------------------------------------
echo 1. Start everything:    start-all.bat
echo 2. Start backend only:  start-backend.bat
echo 3. Start frontend only: start-frontend.bat
echo 4. Stop everything:     stop-all.bat
echo 5. Open browser:        http://localhost:3000
echo 6. Reset database:      reset-database.bat
echo.

echo ========================================
echo    STATUS CHECK COMPLETE
echo ========================================
echo.
pause
```

---

## 📋 Complete File Checklist

After creating all these files, your project should have:
```
C:\Users\User\Desktop\outputs\travel_crm\
├── start-all.bat          ← Start both servers
├── start-backend.bat      ← Start backend only  
├── start-frontend.bat     ← Start frontend only
├── stop-all.bat           ← Stop all servers
├── check-status.bat       ← Check system status
├── setup.bat              ← One-time setup
├── backend\
├── frontend\
└── README.md