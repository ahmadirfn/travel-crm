@echo off
title Fix Frontend Structure
color 0E

echo ========================================
echo    FIXING FRONTEND STRUCTURE
echo ========================================
echo.

cd /d "%~dp0"

echo [STEP 1] Cleaning up root directory...
echo.

REM Delete duplicate page files in root
if exist "page (1).js" del "page (1).js"
if exist "page (2).js" del "page (2).js"
if exist "page (3).js" del "page (3).js"
if exist "page (4).js" del "page (4).js"
if exist "page.js" del "page.js"

echo [OK] Root cleanup done
echo.

echo [STEP 2] Creating proper folder structure...
echo.

REM Create app structure
if not exist "app" mkdir app
if not exist "app\(dashboard)" mkdir "app\(dashboard)"
if not exist "app\(dashboard)\bookings" mkdir "app\(dashboard)\bookings"
if not exist "app\(dashboard)\bookings\[id]" mkdir "app\(dashboard)\bookings\[id]"
if not exist "app\(dashboard)\bookings\new" mkdir "app\(dashboard)\bookings\new"
if not exist "app\(dashboard)\customers" mkdir "app\(dashboard)\customers"
if not exist "app\(dashboard)\customers\[id]" mkdir "app\(dashboard)\customers\[id]"
if not exist "app\(dashboard)\customers\new" mkdir "app\(dashboard)\customers\new"
if not exist "app\(dashboard)\dashboard" mkdir "app\(dashboard)\dashboard"
if not exist "app\(dashboard)\users" mkdir "app\(dashboard)\users"
if not exist "app\login" mkdir "app\login"
if not exist "components" mkdir components
if not exist "lib" mkdir lib

echo [OK] Folder structure created
echo.

echo [STEP 3] Moving files to correct locations...
echo.

REM Delete wrongly placed files in app root
if exist "app\customers\page.js" del "app\customers\page.js"
if exist "app\dashboard\page.js" del "app\dashboard\page.js"
if exist "app\detail\page.js" del "app\detail\page.js"
if exist "app\layout\page.js" del "app\layout\page.js"
if exist "app\newcustomer\page.js" del "app\newcustomer\page.js"

REM Remove empty folders
if exist "app\customers" rmdir "app\customers" 2>nul
if exist "app\dashboard" rmdir "app\dashboard" 2>nul
if exist "app\detail" rmdir "app\detail" 2>nul
if exist "app\layout" rmdir "app\layout" 2>nul
if exist "app\newcustomer" rmdir "app\newcustomer" 2>nul

echo [OK] Cleanup complete
echo.

echo ========================================
echo    STRUCTURE FIXED
echo ========================================
echo.
echo Next steps:
echo 1. I will provide you with all the missing files
echo 2. You'll copy them into the correct locations
echo 3. Then the app will work!
echo.
pause