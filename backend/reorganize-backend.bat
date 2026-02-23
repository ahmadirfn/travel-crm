@echo off
title Reorganizing Backend Files
color 0E

echo ========================================
echo    REORGANIZING BACKEND STRUCTURE
echo ========================================
echo.

cd /d "%~dp0"

echo Creating folder structure...
if not exist "src" mkdir src
if not exist "src\config" mkdir src\config
if not exist "src\controllers" mkdir src\controllers
if not exist "src\middleware" mkdir src\middleware
if not exist "src\routes" mkdir src\routes
if not exist "src\utils" mkdir src\utils
if not exist "scripts" mkdir scripts
echo [OK] Folders created
echo.

echo Moving files to correct locations...
echo.

if exist "server.js" (
    move server.js src\ >nul 2>&1
    echo [OK] Moved server.js to src\
)

if exist "database.js" (
    move database.js src\config\ >nul 2>&1
    echo [OK] Moved database.js to src\config\
)

if exist "authController.js" (
    move authController.js src\controllers\ >nul 2>&1
    echo [OK] Moved authController.js to src\controllers\
)

if exist "bookingController.js" (
    move bookingController.js src\controllers\ >nul 2>&1
    echo [OK] Moved bookingController.js to src\controllers\
)

if exist "customerController.js" (
    move customerController.js src\controllers\ >nul 2>&1
    echo [OK] Moved customerController.js to src\controllers\
)

if exist "userController.js" (
    move userController.js src\controllers\ >nul 2>&1
    echo [OK] Moved userController.js to src\controllers\
)

if exist "auth.js" (
    move auth.js src\middleware\ >nul 2>&1
    echo [OK] Moved auth.js to src\middleware\
)

if exist "authRoutes.js" (
    move authRoutes.js src\routes\ >nul 2>&1
    echo [OK] Moved authRoutes.js to src\routes\
)

if exist "bookingRoutes.js" (
    move bookingRoutes.js src\routes\ >nul 2>&1
    echo [OK] Moved bookingRoutes.js to src\routes\
)

if exist "customerRoutes.js" (
    move customerRoutes.js src\routes\ >nul 2>&1
    echo [OK] Moved customerRoutes.js to src\routes\
)

if exist "userRoutes.js" (
    move userRoutes.js src\routes\ >nul 2>&1
    echo [OK] Moved userRoutes.js to src\routes\
)

if exist "auditLog.js" (
    move auditLog.js src\utils\ >nul 2>&1
    echo [OK] Moved auditLog.js to src\utils\
)

if exist "jwt.js" (
    move jwt.js src\utils\ >nul 2>&1
    echo [OK] Moved jwt.js to src\utils\
)

if exist "migrate.js" (
    move migrate.js scripts\ >nul 2>&1
    echo [OK] Moved migrate.js to scripts\
)

if exist "seed.js" (
    move seed.js scripts\ >nul 2>&1
    echo [OK] Moved seed.js to scripts\
)

echo.
echo ========================================
echo    REORGANIZATION COMPLETE
echo ========================================
echo.
echo Verifying structure...
echo.

echo Backend\
tree /F src
tree /F scripts
echo.

echo Files remaining in backend root:
dir /b | findstr /v "src scripts node_modules"
echo.

echo ========================================
echo.
echo Your backend is now properly organized!
echo You can now run: npm run dev
echo.
pause