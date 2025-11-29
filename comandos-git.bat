@echo off
REM ================================================================
REM SCRIPT DE CONFIGURACIÓN PARA GITHUB - TECHHIRE (WINDOWS)
REM ================================================================
REM 
REM INSTRUCCIONES:
REM 1. Primero crea el repositorio en GitHub (vacío, sin README)
REM 2. Reemplaza TU_USUARIO con tu nombre de usuario de GitHub
REM 3. Ejecuta este archivo .bat
REM

echo ========================================
echo   TECHHIRE - Configuracion para GitHub
echo ========================================
echo.

REM PASO 1: Inicializar Git
echo [1/6] Inicializando repositorio Git...
git init
echo.

REM PASO 2: Agregar archivos
echo [2/6] Agregando archivos...
git add .
echo.

REM PASO 3: Primer commit
echo [3/6] Creando primer commit...
git commit -m "Initial commit: Sistema TechHire completo"
echo.

REM PASO 4: Renombrar rama a main
echo [4/6] Renombrando rama a main...
git branch -M main
echo.

REM PASO 5: Conectar con GitHub
echo [5/6] Conectando con GitHub...
echo.
echo ATENCION: Debes ejecutar este comando manualmente:
echo git remote add origin https://github.com/TU_USUARIO/techhire-sistema-entrevistas.git
echo.
echo Reemplaza TU_USUARIO con tu nombre de usuario de GitHub
echo.
pause

REM PASO 6: Push inicial
echo [6/6] Subiendo a GitHub...
git push -u origin main
echo.

REM PASO 7: Crear tag
echo Creando tag v1.0.0...
git tag -a v1.0.0 -m "Release v1.0.0: Primera version estable"
git push origin v1.0.0
echo.

echo ========================================
echo   Configuracion completada!
echo ========================================
echo.
echo Proximos pasos:
echo 1. Ve a GitHub y verifica que todo este subido
echo 2. Agrega topics al repositorio
echo 3. Crea un Release
echo.
echo Tu repositorio: https://github.com/TU_USUARIO/techhire-sistema-entrevistas
echo.
pause
