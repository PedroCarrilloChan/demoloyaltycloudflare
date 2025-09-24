# GitHub Actions CI/CD Configuration

Este directorio contiene la configuración de CI/CD para el despliegue automatizado a Cloudflare Pages.

## Workflows Configurados

### 1. `cloudflare-deploy.yml` - Pipeline Principal
- **Trigger**: Push a `main` (producción) y `develop` (staging)
- **Jobs**: 
  - `validate`: Validación de dependencias y type checking
  - `build`: Build optimizado usando scripts personalizados
  - `deploy-staging`: Despliegue a entorno de staging
  - `deploy-production`: Despliegue a entorno de producción
  - `cleanup`: Limpieza de artifacts antiguos

### 2. `pr-preview.yml` - Previews de Pull Requests
- **Trigger**: Pull Requests a `main` y `develop`
- **Funcionalidad**: 
  - Crea preview deployments para cada PR
  - Actualiza comentarios con URLs de preview
  - Limpia recursos al cerrar PR

## Secrets Requeridos en GitHub

Configura estos secrets en `Settings > Secrets and variables > Actions`:

### Cloudflare Secrets
```
CLOUDFLARE_API_TOKEN=<tu_api_token>
CLOUDFLARE_ACCOUNT_ID=<tu_account_id>
```

### Environment Variables para la Aplicación
Configurar en Cloudflare Pages Dashboard, NO en GitHub:
```
WALLET_CLUB_PROGRAM_ID=<smartpasses_program_id>
WALLET_CLUB_API_KEY=<smartpasses_api_key>
ANDROID_INSTALL_URL=<android_install_service_url>
CHATGPT_BUILDER_ACCESS_TOKEN=<chatgpt_builder_token>
```

## Configuración de Proyectos en Cloudflare

### Staging Project
- **Nombre**: `smartpasses-staging`
- **Build command**: `npm run build`
- **Build output directory**: `dist/public`
- **Environment variables**: Configurar las 4 variables requeridas

### Production Project
- **Nombre**: `smartpasses-app`
- **Build command**: `npm run build`
- **Build output directory**: `dist/public`
- **Environment variables**: Configurar las 4 variables requeridas

## Flujo de Despliegue

### Development
1. Crear feature branch desde `develop`
2. Hacer cambios y push
3. Crear PR hacia `develop`
4. El workflow `pr-preview.yml` crea preview deployment
5. Review y merge del PR
6. Push a `develop` trigguea despliegue a staging

### Production
1. Crear PR desde `develop` hacia `main`
2. Review y merge del PR
3. Push a `main` trigguea despliegue a producción

## Estructura de Build

El pipeline utiliza los scripts optimizados:
- `scripts/validate-dependencies.js` - Validación de compatibilidad
- `scripts/build-cloudflare.sh` - Build automatizado
- `.cloudflareoptimize` - Documentación de optimizaciones

## Troubleshooting

### Error: Missing environment variables
- Verificar que las variables estén configuradas en Cloudflare Pages Dashboard
- NO configurar secrets de la aplicación en GitHub Actions

### Error: Cloudflare API authentication
- Verificar `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`
- Asegurar que el token tenga permisos para Cloudflare Pages

### Error: Build failure
- Revisar logs del job `build`
- Ejecutar `./scripts/build-cloudflare.sh` localmente para debug
- Verificar que todas las dependencias estén actualizadas

## Optimizaciones Implementadas

- ✅ Validación de dependencias antes del build
- ✅ Type checking automático
- ✅ Security audit en cada deployment
- ✅ Artifacts caching para builds más rápidos
- ✅ Cleanup automático de artifacts antiguos
- ✅ PR previews con comentarios automáticos
- ✅ Different environments (staging/production)
- ✅ Build verification y reporting