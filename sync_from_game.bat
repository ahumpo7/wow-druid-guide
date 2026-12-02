@echo off
title WoW Forever - Character and Gear Sync
color 0a
echo ========================================================
echo  Syncing Character and Gear from World of Warcraft...
echo ========================================================

cd /d "%~dp0"
where git >nul 2>nul
if %errorlevel% equ 0 (
  echo [*] Pulling latest sync engine and guide updates from GitHub...
  git checkout -- synced_character.js synced_character.json 2>nul
  git fetch origin main --quiet
  git reset --hard origin/main --quiet
  if %errorlevel% neq 0 (
    if exist ".git\index" del /f /q ".git\index"
    git fetch origin main --quiet
    git reset --hard origin/main --quiet
  )
)

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js is not found on this computer.
  echo Please install Node.js from https://nodejs.org to run the sync.
  echo.
  pause
  exit /b 1
)

node "%~dp0sync.js"
echo.
echo ========================================================
echo  Press any key to close this window...
echo ========================================================
pause >nul
