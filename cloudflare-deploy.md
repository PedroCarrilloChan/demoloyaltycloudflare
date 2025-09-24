# Guía de Despliegue en Cloudflare Pages

## Resumen
Esta aplicación SmartPasses está configurada para desplegarse en Cloudflare Pages con Functions para el backend.

## Arquitectura de Despliegue

### Frontend
- **Plataforma**: Cloudflare Pages
- **Build**: Vite genera archivos estáticos en `dist/public`
- **Routing**: SPA con fallback a `index.html`

### Backend  
- **Plataforma**: Cloudflare Pages Functions
- **Runtime**: Node.js compatible con edge
- **APIs**: Convertidas de Express.js a Functions

## Archivos de Configuración

### `wrangler.toml`
- Configuración principal de Cloudflare
- Define entornos de staging y producción
- Especifica output directory y variables

### `_redirects`
- Maneja routing para SPA
- Enruta APIs a Functions
- Fallback para rutas frontend

### `_headers`
- Headers de seguridad (CSP, HSTS, etc.)
- CORS para APIs
- Cache control para diferentes tipos de archivos

## Variables de Entorno Requeridas

### Secrets (configurar en Cloudflare Dashboard)
```
WALLET_CLUB_PROGRAM_ID=<valor>
WALLET_CLUB_API_KEY=<valor>
ANDROID_INSTALL_URL=<valor>  
CHATGPT_BUILDER_ACCESS_TOKEN=<valor>
```

### Variables del Frontend (para build time)
```
VITE_WALLET_CLUB_PROGRAM_ID=<valor>
VITE_COMPANY_LOGO_URL=<valor>
VITE_COMPANY_NAME=<valor>
VITE_HERO_IMAGE_URL=<valor>
VITE_BOTTOM_IMAGE_URL=<valor>
```

## Pasos de Despliegue

### 1. Preparación del Código
- [ ] Convertir rutas Express a Cloudflare Functions
- [ ] Optimizar build para producción
- [ ] Configurar variables de entorno

### 2. Configuración en GitHub
- [ ] Crear repositorio y hacer push del código
- [ ] Configurar GitHub Actions para CI/CD (opcional)
- [ ] No es necesario configurar secrets en GitHub (se configuran en Cloudflare)

### 3. Configuración en Cloudflare
- [ ] Crear proyecto en Cloudflare Pages  
- [ ] Conectar repositorio de GitHub
- [ ] Configurar build settings: Framework: None, Build output: dist/public
- [ ] Configurar variables de entorno en Pages project settings (NO en wrangler.toml)
- [ ] Configurar dominio personalizado (opcional)

### 4. Verificación
- [ ] Probar despliegue en staging
- [ ] Verificar APIs funcionando
- [ ] Probar aplicación completa
- [ ] Promover a producción

## Comandos Útiles

```bash
# Desarrollo local
npm run dev

# Build para producción  
npm run build

# Preview del build
npm run preview

# Deploy usando Wrangler (manual)
npx wrangler pages publish dist/public

# Ver logs en desarrollo con Wrangler
npx wrangler pages dev dist/public

# Ver logs de producción
npx wrangler tail --format=pretty
```

## Estructura del Proyecto

### Frontend (Vite build)
```
dist/
├── index.html
├── assets/
│   ├── main.js
│   └── main.css
└── manifest.json
```

### Backend (Pages Functions)
```
functions/
└── api/
    ├── register.ts          # /api/register
    ├── send-email.ts        # /api/send-email  
    ├── send-install-url.ts  # /api/send-install-url
    ├── send-device-type.ts  # /api/send-device-type
    ├── android-link.ts      # /api/android-link
    └── loyalty-data.ts      # /api/loyalty-data
```

## Diferencias vs Replit

### Ventajas de Cloudflare
- ✅ CDN global automático
- ✅ HTTPS automático  
- ✅ Escalado automático
- ✅ Mayor rendimiento y menores costos
- ✅ Mejor seguridad por defecto
- ✅ Sin necesidad de mantener servidor

### Consideraciones
- ⚠️ Runtime edge (sin process.env, usar env bindings)
- ⚠️ Sesiones requieren KV Storage en lugar de memoria
- ⚠️ APIs externas pueden tener latencia diferente
- ⚠️ Cold starts ocasionales en Functions