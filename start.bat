@echo off
title EiiBOX - local preview
cd /d "%~dp0"

where python >nul 2>&1
if errorlevel 1 (
  echo Python not found. Opening the site directly instead.
  start "" "%~dp0index.html"
  goto :eof
)

echo Starting EiiBOX at http://localhost:8080
start "EiiBOX server" /min cmd /c "python -m http.server 8080"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080"
