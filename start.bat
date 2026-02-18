@echo off
setlocal enabledelayedexpansion

title [Tauri] PC Dashboard

echo ============================================
echo   PC Dashboard - Cyberpunk System Monitor
echo ============================================
echo.

rem --- Check Rust installation ---
where cargo >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Cargo not found. Please install Rust: https://rustup.rs
    pause
    exit /b 1
)

rem --- Navigate to project directory ---
cd /d "%~dp0"

rem --- Install npm dependencies if needed ---
if not exist "node_modules" (
    echo [INFO] Installing npm dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting Tauri development server...
echo [INFO] This will compile Rust backend + start Vite frontend
echo [INFO] First launch may take a few minutes for Rust compilation
echo.

rem --- Launch Tauri dev (handles both frontend and backend) ---
call npm run tauri dev

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Tauri dev failed. Check the error messages above.
    pause
    exit /b 1
)

pause
