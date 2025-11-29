@echo off
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║   🎯 TECHHIRE - INSTALACIÓN Y EJECUCIÓN AUTOMÁTICA      ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM Verificar Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Error: Node.js no está instalado
    echo 📥 Descarga Node.js desde: https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js detectado
node --version
echo ✅ npm detectado
npm --version
echo.

REM Instalar dependencias
echo 📦 Instalando dependencias...
echo    (Esto puede tomar 1-2 minutos)
echo.
call npm install

if %errorlevel% equ 0 (
    echo.
    echo ✅ Dependencias instaladas correctamente
    echo.
    echo 🚀 Iniciando aplicación en modo desarrollo...
    echo    La aplicación se abrirá en: http://localhost:3000
    echo.
    echo ⚠️  Presiona Ctrl+C para detener el servidor
    echo.
    timeout /t 2 /nobreak >nul
    call npm start
) else (
    echo.
    echo ❌ Error al instalar dependencias
    echo 💡 Intenta manualmente:
    echo    1. npm install
    echo    2. npm start
    pause
)
