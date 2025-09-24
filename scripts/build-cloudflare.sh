#!/bin/bash
# Script de build optimizado para Cloudflare Pages
# Este script prepara y optimiza la aplicación para despliegue en Cloudflare

set -e

echo "🚀 Iniciando build para Cloudflare Pages..."

# Limpiar build anterior
echo "🧹 Limpiando archivos de build anteriores..."
rm -rf dist

# Verificar que estamos en modo de producción
export NODE_ENV=production

# Ejecutar build del frontend con Vite
echo "📦 Construyendo aplicación frontend..."
npm run build

# Verificar que el directorio de salida existe
if [ ! -d "dist/public" ]; then
    echo "❌ Error: dist/public no fue creado por Vite"
    exit 1
fi

# Verificar que las funciones de Cloudflare están presentes
echo "🔍 Verificando funciones de Cloudflare..."
if [ ! -d "functions" ]; then
    echo "❌ Error: Directorio functions no encontrado"
    exit 1
fi

# Contar funciones disponibles
FUNCTION_COUNT=$(find functions -name "*.ts" | wc -l)
echo "✅ Encontradas $FUNCTION_COUNT funciones de Cloudflare"

# Verificar archivos de configuración críticos
echo "🔍 Verificando archivos de configuración..."
REQUIRED_FILES=("wrangler.toml" "_redirects" "_headers")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file - presente"
    else
        echo "❌ $file - faltante"
        exit 1
    fi
done

# Verificar que los assets fueron generados correctamente
echo "🔍 Verificando assets generados..."
if [ -f "dist/public/index.html" ]; then
    echo "✅ index.html generado correctamente"
else
    echo "❌ Error: index.html no encontrado en dist/public"
    exit 1
fi

# Mostrar estructura final del build
echo "📁 Estructura del build:"
echo "dist/public/ (Frontend estático)"
find dist/public -type f -name "*.html" -o -name "*.js" -o -name "*.css" | head -10
echo "functions/ (Cloudflare Functions)"
find functions -name "*.ts" | head -10

# Verificar tamaño de archivos críticos
echo "📊 Análisis de tamaño de archivos:"
if [ -f "dist/public/index.html" ]; then
    HTML_SIZE=$(stat -f%z "dist/public/index.html" 2>/dev/null || stat -c%s "dist/public/index.html" 2>/dev/null || echo "unknown")
    echo "index.html: ${HTML_SIZE} bytes"
fi

# Contar archivos JS y CSS
JS_COUNT=$(find dist/public -name "*.js" | wc -l)
CSS_COUNT=$(find dist/public -name "*.css" | wc -l)
echo "Archivos JS: $JS_COUNT"
echo "Archivos CSS: $CSS_COUNT"

echo "🎉 Build para Cloudflare Pages completado exitosamente!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Configurar variables de entorno en Cloudflare Pages:"
echo "   - WALLET_CLUB_PROGRAM_ID"
echo "   - WALLET_CLUB_API_KEY" 
echo "   - ANDROID_INSTALL_URL"
echo "   - CHATGPT_BUILDER_ACCESS_TOKEN"
echo "2. Conectar repositorio GitHub a Cloudflare Pages"
echo "3. Configurar build settings: Build output directory = 'dist/public'"
echo "4. Desplegar!"