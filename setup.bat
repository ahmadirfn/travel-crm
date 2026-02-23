@echo off
color 0A
title Travel CRM - Automated Setup Script

echo ========================================
echo    TRAVEL CRM - AUTOMATED SETUP
echo ========================================
echo.
echo Current Directory: %cd%
echo.

:: Check if running in correct directory
if not exist "backend" (
    echo [ERROR] Backend folder not found!
    echo Please run this script from: C:\Users\User\Desktop\outputs\travel_crm
    echo.
    echo Current location: %cd%
    pause
    exit /b 1
)

if not exist "frontend" (
    echo [ERROR] Frontend folder not found!
    echo Please run this script from: C:\Users\User\Desktop\outputs\travel_crm
    echo.
    echo Current location: %cd%
    pause
    exit /b 1
)

echo [STEP 1/9] Checking Node.js installation...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo [OK] Node.js is installed
echo.

echo [STEP 2/9] Checking npm...
where npm >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm not found!
    pause
    exit /b 1
)
npm --version
echo [OK] npm is installed
echo.

echo [STEP 3/9] Checking PostgreSQL installation...
where psql >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] PostgreSQL not found!
    echo.
    echo Please install PostgreSQL from: https://www.postgresql.org/download/windows/
    echo After installation, you may need to add it to your PATH:
    echo C:\Program Files\PostgreSQL\14\bin
    pause
    exit /b 1
)
psql --version
echo [OK] PostgreSQL is installed
echo.

echo [STEP 4/9] Setting up Backend...
cd backend

:: Check if .env already exists
if exist ".env" (
    echo [INFO] .env file already exists. Skipping copy.
) else (
    if exist ".env.example" (
        echo [INFO] Creating .env file from template...
        copy .env.example .env >nul
        echo [OK] .env file created
        echo.
        echo ========================================
        echo   ACTION REQUIRED - EDIT .env FILE
        echo ========================================
        echo.
        echo Please edit: backend\.env
        echo.
        echo Change this line:
        echo   DB_PASSWORD=your_password_here
        echo.
        echo To your actual PostgreSQL password, for example:
        echo   DB_PASSWORD=mypassword123
        echo.
        echo Opening .env file in Notepad...
        timeout /t 2 /nobreak >nul
        start notepad .env
        echo.
        echo Press any key AFTER you've saved the .env file...
        pause >nul
    ) else (
        echo [ERROR] .env.example not found!
        pause
        exit /b 1
    )
)

:: Check if node_modules exists
if exist "node_modules" (
    echo [INFO] Backend dependencies already installed. Skipping...
) else (
    echo [INFO] Installing backend dependencies...
    echo This may take 1-2 minutes...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install backend dependencies!
        echo.
        echo Try running this manually:
        echo   cd C:\Users\User\Desktop\outputs\travel_crm\backend
        echo   npm install
        pause
        exit /b 1
    )
    echo [OK] Backend dependencies installed
)
echo.

cd ..

echo [STEP 5/9] Setting up Frontend...
cd frontend

:: Check if .env.local already exists
if exist ".env.local" (
    echo [INFO] .env.local file already exists. Skipping copy.
) else (
    if exist ".env.local.example" (
        echo [INFO] Creating .env.local file from template...
        copy .env.local.example .env.local >nul
        echo [OK] .env.local file created
        echo [INFO] Default API URL: http://localhost:5000/api
    ) else (
        echo [WARNING] .env.local.example not found, creating default...
        echo NEXT_PUBLIC_API_URL=http://localhost:5000/api > .env.local
        echo [OK] .env.local file created with defaults
    )
)

:: Check if node_modules exists
if exist "node_modules" (
    echo [INFO] Frontend dependencies already installed. Skipping...
) else (
    echo [INFO] Installing frontend dependencies...
    echo This may take 2-3 minutes...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install frontend dependencies!
        echo.
        echo Try running this manually:
        echo   cd C:\Users\User\Desktop\outputs\travel_crm\frontend
        echo   npm install
        pause
        exit /b 1
    )
    echo [OK] Frontend dependencies installed
)
echo.

cd ..

echo [STEP 6/9] Creating PostgreSQL Database...
echo.
echo You will be prompted for your PostgreSQL password.
echo This is the password you set when you installed PostgreSQL.
echo.
pause

:: Try to create database
psql -U postgres -c "CREATE DATABASE travel_crm;" 2>nul
if %errorlevel% equ 0 (
    echo [OK] Database 'travel_crm' created successfully
) else (
    echo [INFO] Database might already exist (this is okay)
    echo Verifying database exists...
    psql -U postgres -c "\l" | findstr "travel_crm" >nul
    if %errorlevel% equ 0 (
        echo [OK] Database 'travel_crm' verified
    ) else (
        echo [ERROR] Could not create or find database!
        echo.
        echo Please create it manually:
        echo   1. Open Command Prompt
        echo   2. Run: psql -U postgres
        echo   3. Enter password
        echo   4. Run: CREATE DATABASE travel_crm;
        echo   5. Run: \q
        echo   6. Re-run this setup script
        pause
        exit /b 1
    )
)
echo.

echo [STEP 7/9] Running Database Migration...
cd backend
echo [INFO] Creating database tables...
call npm run migrate
if %errorlevel% neq 0 (
    echo [ERROR] Migration failed!
    echo.
    echo Common issues:
    echo   1. Wrong password in backend\.env
    echo   2. PostgreSQL service not running
    echo   3. Database doesn't exist
    echo.
    echo To fix:
    echo   1. Check DB_PASSWORD in backend\.env
    echo   2. Start PostgreSQL: net start postgresql-x64-14
    echo   3. Verify database: psql -U postgres -c "\l"
    pause
    exit /b 1
)
echo [OK] Database tables created
echo.

echo [STEP 8/9] Seeding Sample Data...
call npm run seed
if %errorlevel% neq 0 (
    echo [ERROR] Seeding failed!
    echo.
    echo The database structure is created but sample data could not be added.
    echo You can try seeding again later by running:
    echo   cd C:\Users\User\Desktop\outputs\travel_crm\backend
    echo   npm run seed
    pause
    exit /b 1
)
echo [OK] Sample data loaded
echo.

cd ..

echo [STEP 9/9] Creating Helper Scripts...

:: Create backend startup script
(
echo @echo off
echo title Travel CRM - Backend Server
echo color 0B
echo cd /d "%%~dp0backend"
echo echo ========================================
echo echo    TRAVEL CRM - BACKEND SERVER
echo echo ========================================
echo echo.
echo echo Starting backend on http://localhost:5000
echo echo.
echo echo Keep this window open while using the app.
echo echo Press Ctrl+C to stop the server.
echo echo.
echo npm run dev
) > start-backend.bat

:: Create frontend startup script
(
echo @echo off
echo title Travel CRM - Frontend Server
echo color 0E
echo cd /d "%%~dp0frontend"
echo echo ========================================
echo echo    TRAVEL CRM - FRONTEND SERVER
echo echo ========================================
echo echo.
echo echo Starting frontend on http://localhost:3000
echo echo.
echo echo Keep this window open while using the app.
echo echo Press Ctrl+C to stop the server.
echo echo.
echo npm run dev
) > start-frontend.bat

:: Create combined startup script
(
echo @echo off
echo title Travel CRM - Starting System
echo color 0A
echo echo ========================================
echo echo    TRAVEL CRM - STARTING SYSTEM
echo echo ========================================
echo echo.
echo echo Starting backend server...
echo start cmd /k "cd /d %%~dp0 && start-backend.bat"
echo timeout /t 5 /nobreak ^>nul
echo echo.
echo echo Starting frontend server...
echo start cmd /k "cd /d %%~dp0 && start-frontend.bat"
echo echo.
echo echo ========================================
echo echo Both servers are starting!
echo echo.
echo echo Backend:  http://localhost:5000
echo echo Frontend: http://localhost:3000
echo echo.
echo echo Wait 10 seconds, then open your browser to:
echo echo http://localhost:3000
echo echo ========================================
echo echo.
echo timeout /t 5
) > start-all.bat

:: Create stop script
(
echo @echo off
echo title Stopping Travel CRM
echo echo Stopping Backend ^(Port 5000^)...
echo for /f "tokens=5" %%%%a in ^('netstat -ano ^| findstr :5000'^) do taskkill /F /PID %%%%a 2^>nul
echo echo.
echo echo Stopping Frontend ^(Port 3000^)...
echo for /f "tokens=5" %%%%a in ^('netstat -ano ^| findstr :3000'^) do taskkill /F /PID %%%%a 2^>nul
echo echo.
echo echo All servers stopped!
echo timeout /t 2
) > stop-all.bat

:: Create status check script
(
echo @echo off
echo title Travel CRM - Status Check
echo echo ========================================
echo echo    TRAVEL CRM - STATUS CHECK
echo echo ========================================
echo echo.
echo echo Checking Backend ^(Port 5000^)...
echo netstat -ano ^| findstr :5000
echo if %%errorlevel%% equ 0 ^(
echo     echo [OK] Backend is running
echo ^) else ^(
echo     echo [X] Backend is NOT running
echo ^)
echo echo.
echo echo Checking Frontend ^(Port 3000^)...
echo netstat -ano ^| findstr :3000
echo if %%errorlevel%% equ 0 ^(
echo     echo [OK] Frontend is running
echo ^) else ^(
echo     echo [X] Frontend is NOT running
echo ^)
echo echo.
echo pause
) > check-status.bat

:: Create open browser script
(
echo @echo off
echo echo Opening Travel CRM in browser...
echo start http://localhost:3000
echo timeout /t 1
) > open-browser.bat

echo [OK] Helper scripts created
echo.

echo ========================================
echo    SETUP COMPLETED SUCCESSFULLY!
echo ========================================
echo.
echo Login Credentials:
echo   Email:    admin@travelagency.com
echo   Password: Admin123!
echo.
echo   OR
echo.
echo   Email:    staff@travelagency.com
echo   Password: Staff123!
echo.
echo ========================================
echo    HOW TO START THE APPLICATION
echo ========================================
echo.
echo Option 1 - Start Everything (Recommended):
echo   Double-click: start-all.bat
echo   Wait 10 seconds
echo   Browser will auto-open to http://localhost:3000
echo.
echo Option 2 - Start Manually:
echo   1. Double-click: start-backend.bat
echo   2. Double-click: start-frontend.bat
echo   3. Double-click: open-browser.bat
echo.
echo Option 3 - Command Prompt:
echo   cd C:\Users\User\Desktop\outputs\travel_crm
echo   start-all.bat
echo.
echo ========================================
echo    OTHER HELPER SCRIPTS
echo ========================================
echo.
echo stop-all.bat       - Stop all servers
echo check-status.bat   - Check what's running
echo open-browser.bat   - Open in browser
echo.
echo ========================================
echo.
echo Press any key to exit setup...
pause >nul