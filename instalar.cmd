@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Instalando Diseno
echo.
echo === 1/3 Dependencias del frontend (Frontend) ===
pushd Frontend
call npm install
if errorlevel 1 (popd & goto fallo)
popd
echo.
echo === 2/3 Dependencias del backend (Backend) ===
pushd Backend
call npm install
if errorlevel 1 (popd & goto fallo)
popd
echo.
echo === 3/3 Skills de Claude Code (.claude/skills) ===
call npx -y skills@latest install -a claude-code
if errorlevel 1 goto fallo
echo.
echo === Listo ===
echo 1. Pon tu contrasena de MySQL en Backend\.env (DB_PASSWORD) y ejecuta: cd Backend ^&^& npm run db:schema
echo 2. Backend:  cd Backend  ^&^& npm run dev
echo 3. Frontend: cd Frontend ^&^& npm start
echo.
pause
exit /b 0
:fallo
echo.
echo *** Algo fallo. Revisa el mensaje de arriba. ***
pause
exit /b 1
