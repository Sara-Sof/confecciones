@echo off
echo --- Iniciando Gestor de Confecciones ---

REM Intenta encontrar docker-compose en el PATH
where docker-compose >nul 2>nul
if %errorlevel% equ 0 (
    echo [INFO] docker-compose encontrado en el PATH. Ejecutando...
    docker-compose up --build
    goto :EOF
)

REM Intenta encontrar docker (para docker compose v2)
where docker >nul 2>nul
if %errorlevel% equ 0 (
    echo [INFO] docker encontrado. Intentando usar 'docker compose'...
    docker compose up --build
    goto :EOF
)

REM Intenta buscar en la ruta por defecto de Docker Desktop
if exist "C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe" (
    echo [INFO] docker-compose encontrado en ruta estandar. Ejecutando...
    "C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe" up --build
    goto :EOF
)

echo.
echo [ERROR] No se pudo encontrar Docker.
echo Por favor, asegurate de que Docker Desktop esta instalado y ejecutandose.
echo Si acabas de instalarlo, reinicia tu computadora.
echo.
pause
