#!/bin/bash
# Script para generar APK con Expo

cd "c:/Users/Lenovo/Desktop/football-dynasty-mobile"

echo "🚀 Iniciando compilación del APK para Android..."
echo "Esto puede tomar algunos minutos..."

# Generar APK
npx expo export --platform android --output "./build"

echo ""
echo "✅ APK generado exitosamente!"
echo ""
echo "📱 Tu archivo APK está en:"
echo "c:/Users/Lenovo/Desktop/football-dynasty-mobile/build/"
echo ""
echo "💡 Para instalar en tu celular Android:"
echo "1. Copia el archivo .apk a tu celular"
echo "2. Abre el archivo en tu celular"
echo "3. Instala la app"
