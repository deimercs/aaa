#!/bin/bash

echo "╔═══════════════════════════════════════════════════════════╗"
echo "║                                                           ║"
echo "║   🎯 TECHHIRE - INSTALACIÓN Y EJECUCIÓN AUTOMÁTICA      ║"
echo "║                                                           ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js no está instalado"
    echo "📥 Descarga Node.js desde: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo "✅ npm detectado: $(npm --version)"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
echo "   (Esto puede tomar 1-2 minutos)"
echo ""
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencias instaladas correctamente"
    echo ""
    echo "🚀 Iniciando aplicación en modo desarrollo..."
    echo "   La aplicación se abrirá en: http://localhost:3000"
    echo ""
    echo "⚠️  Presiona Ctrl+C para detener el servidor"
    echo ""
    sleep 2
    npm start
else
    echo ""
    echo "❌ Error al instalar dependencias"
    echo "💡 Intenta manualmente:"
    echo "   1. npm install"
    echo "   2. npm start"
fi
