#!/bin/bash

# ================================================================
# SCRIPT DE CONFIGURACIÓN PARA GITHUB - TECHHIRE
# ================================================================
# 
# INSTRUCCIONES:
# 1. Primero crea el repositorio en GitHub (vacío, sin README)
# 2. Reemplaza TU_USUARIO con tu nombre de usuario de GitHub
# 3. Ejecuta estos comandos en tu terminal
#

echo "🚀 Configurando Git y GitHub para TechHire..."

# PASO 1: Inicializar Git
echo "📦 Inicializando repositorio Git..."
git init

# PASO 2: Agregar archivos
echo "➕ Agregando archivos..."
git add .

# PASO 3: Primer commit
echo "💾 Creando primer commit..."
git commit -m "Initial commit: Sistema TechHire completo

- Sistema de evaluación de candidatos TIC
- 7 competencias (incluyendo Pensamiento Lateral)
- 21 preguntas basadas en metodología STAR
- Interfaz responsive para mobile/desktop
- Panel de ayuda contextual
- Sistema de puntuación 1-5
- Generación de reportes
- Historial persistente"

# PASO 4: Renombrar rama a main
echo "🌿 Renombrando rama a main..."
git branch -M main

# PASO 5: Conectar con GitHub (REEMPLAZA TU_USUARIO)
echo "🔗 Conectando con GitHub..."
echo "⚠️  IMPORTANTE: Reemplaza TU_USUARIO en el siguiente comando:"
echo ""
echo "git remote add origin https://github.com/TU_USUARIO/techhire-sistema-entrevistas.git"
echo ""
read -p "Presiona ENTER cuando hayas ejecutado el comando anterior..."

# PASO 6: Push inicial
echo "☁️  Subiendo a GitHub..."
git push -u origin main

# PASO 7: Crear tag para primera versión
echo "🏷️  Creando tag v1.0.0..."
git tag -a v1.0.0 -m "Release v1.0.0: Primera versión estable

Características:
✅ 7 competencias para practicantes
✅ 7 competencias para experimentados
✅ Pensamiento lateral incluido
✅ Sistema responsive completo
✅ Panel de ayuda contextual
✅ Criterios de evaluación detallados
✅ Generación de reportes
✅ Historial persistente"

git push origin v1.0.0

echo ""
echo "✅ ¡Configuración completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Ve a tu repositorio en GitHub"
echo "2. Agrega topics: react, entrevistas, reclutamiento, tic"
echo "3. Crea un Release desde la pestaña 'Releases'"
echo "4. ¡Comparte tu proyecto!"
echo ""
echo "🔗 Tu repositorio: https://github.com/TU_USUARIO/techhire-sistema-entrevistas"
echo ""
