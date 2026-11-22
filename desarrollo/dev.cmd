@echo off
setlocal
cd /d "%~dp0"
if exist "%~dp0.tools\node-v22.14.0-win-x64\node.exe" set "PATH=%~dp0.tools\node-v22.14.0-win-x64;%PATH%"
where node >nul 2>nul
if errorlevel 1 (
  echo Instala Node.js 22 o posterior antes de iniciar Proyecto N.
  exit /b 1
)
if not exist "node_modules\vite\bin\vite.js" (
  call npm install
  if errorlevel 1 exit /b 1
)
call npm run dev
