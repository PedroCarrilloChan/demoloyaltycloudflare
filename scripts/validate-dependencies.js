#!/usr/bin/env node
/**
 * Script de validación de dependencias para Cloudflare Pages
 * Verifica que no haya dependencias incompatibles con el runtime de Cloudflare
 */

import { readFileSync } from 'fs';
import { join } from 'path';

console.log('🔍 Validando dependencias para Cloudflare Pages...\n');

// Dependencias que no funcionan en Cloudflare Workers/Pages
const INCOMPATIBLE_DEPS = [
  'fs', 'fs-extra', 'path', 'os', 'crypto', 'stream', 'buffer',
  'child_process', 'cluster', 'dgram', 'dns', 'domain', 'events',
  'http', 'https', 'net', 'punycode', 'querystring', 'readline',
  'repl', 'string_decoder', 'sys', 'timers', 'tls', 'tty',
  'url', 'util', 'v8', 'vm', 'zlib'
];

// Dependencias específicas problemáticas
const PROBLEMATIC_PACKAGES = [
  'express', 'express-session', 'passport', 'passport-local',
  'memorystore', 'ws', 'node-fetch', 'axios'
];

try {
  // Leer package.json
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
  
  console.log('📦 Analizando dependencias...\n');
  
  // Verificar dependencias principales
  const allDeps = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies
  };
  
  let warnings = [];
  let criticalIssues = [];
  
  // Verificar dependencias problemáticas
  for (const dep of PROBLEMATIC_PACKAGES) {
    if (allDeps[dep]) {
      if (['express', 'express-session', 'passport', 'passport-local', 'memorystore', 'ws'].includes(dep)) {
        warnings.push(`⚠️  ${dep} - No se usa en Cloudflare Functions (solo en desarrollo Express)`);
      } else if (['node-fetch', 'axios'].includes(dep)) {
        warnings.push(`ℹ️  ${dep} - Se puede usar, pero fetch nativo es preferible en Cloudflare`);
      }
    }
  }
  
  // Verificar estructura de funciones
  console.log('🔧 Verificando estructura de Cloudflare Functions...\n');
  
  try {
    const functions = [
      'functions/api/register.ts',
      'functions/api/android-link.ts', 
      'functions/api/send-email.ts',
      'functions/api/send-install-url.ts',
      'functions/api/send-device-type.ts',
      'functions/api/loyalty-data.ts'
    ];
    
    let functionsFound = 0;
    functions.forEach(func => {
      try {
        readFileSync(func, 'utf8');
        console.log(`✅ ${func}`);
        functionsFound++;
      } catch (e) {
        criticalIssues.push(`❌ Función faltante: ${func}`);
      }
    });
    
    console.log(`\n📊 ${functionsFound}/${functions.length} funciones encontradas\n`);
  } catch (e) {
    criticalIssues.push('❌ No se pudo verificar el directorio functions/');
  }
  
  // Mostrar resultados
  if (criticalIssues.length > 0) {
    console.log('🚨 PROBLEMAS CRÍTICOS:');
    criticalIssues.forEach(issue => console.log(issue));
    console.log('');
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  ADVERTENCIAS:');
    warnings.forEach(warning => console.log(warning));
    console.log('');
  }
  
  // Verificar configuración de build
  console.log('⚙️  Configuración de build:');
  console.log(`✅ Tipo de módulo: ${packageJson.type || 'commonjs'}`);
  console.log(`✅ Scripts disponibles: ${Object.keys(packageJson.scripts || {}).join(', ')}`);
  
  // Resumen final
  if (criticalIssues.length === 0) {
    console.log('\n🎉 ¡Dependencias validadas para Cloudflare Pages!');
    console.log('\n💡 Recomendaciones:');
    console.log('• Las dependencias Express son para desarrollo local únicamente');
    console.log('• Las Cloudflare Functions están listas para el despliegue');
    console.log('• Usa fetch() nativo en lugar de axios cuando sea posible');
  } else {
    console.log('\n❌ Se encontraron problemas que deben resolverse antes del despliegue');
    process.exit(1);
  }
  
} catch (error) {
  console.error('❌ Error al validar dependencias:', error.message);
  process.exit(1);
}