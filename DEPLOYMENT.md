# Guía de Despliegue - SmartPasses App

Esta guía cubre el proceso completo para desplegar la aplicación SmartPasses a Cloudflare Pages via GitHub.

## 📋 Requisitos Previos

### Cuentas y Servicios Requeridos
- [ ] Cuenta de GitHub con repositorio configurado
- [ ] Cuenta de Cloudflare con Pages habilitado
- [ ] Cuenta de SmartPasses con API access
- [ ] Servicio de instalación Android configurado
- [ ] ChatGPT Builder API access token

### Herramientas Locales (Opcional para desarrollo)
- Node.js 18+ 
- npm o yarn
- Git

## 🔐 Variables de Entorno Requeridas

### Variables de Producción (Configurar en Cloudflare Pages)

#### SmartPasses Integration
```bash
WALLET_CLUB_PROGRAM_ID=<your_smartpasses_program_id>
# Descripción: ID del programa de loyalty cards en SmartPasses
# Ejemplo: "sp_program_abc123"
# Ubicación: SmartPasses Dashboard > Programs > Program ID

WALLET_CLUB_API_KEY=<your_smartpasses_api_key>
# Descripción: API key para autenticación con SmartPasses API
# Ejemplo: "sk_live_abc123def456..."
# Ubicación: SmartPasses Dashboard > API Keys > Server Key
# ⚠️  CRÍTICO: Usar Server Key, NO Public Key
```

#### Android Installation Service
```bash
ANDROID_INSTALL_URL=<your_android_service_url>
# Descripción: URL del servicio que genera enlaces de instalación Android
# Ejemplo: "https://api.android-installer.com/v1"
# Nota: Servicio externo para generar deep links de instalación
```

#### OpenAI API Integration
```bash
CHATGPT_BUILDER_ACCESS_TOKEN=<your_openai_api_key>
# Descripción: OpenAI API key para generar contenido personalizado
# Ejemplo: "sk-abc123def456..."
# Ubicación: OpenAI Platform > API Keys > Create new secret key
# Uso: Envío de emails con instrucciones personalizadas via OpenAI
```

### Variables de Desarrollo (No configurar en Cloudflare)
```bash
NODE_ENV=development
# Se configura automáticamente en Cloudflare Pages
```

## 🚀 Proceso de Despliegue

### Paso 1: Preparar Repositorio GitHub

1. **Fork o clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd smartpasses-app
   ```

2. **Verificar estructura de archivos**
   ```bash
   npm run validate-dependencies  # Opcional: verificar compatibilidad
   ./scripts/build-cloudflare.sh  # Opcional: probar build local
   ```

3. **Configurar secrets en GitHub**
   - Ve a `Settings > Secrets and variables > Actions`
   - Agrega estos secrets:
     ```
     CLOUDFLARE_API_TOKEN=<tu_cloudflare_api_token>
     CLOUDFLARE_ACCOUNT_ID=<tu_cloudflare_account_id>
     ```
   
   **Cómo obtener Cloudflare credentials:**
   - `CLOUDFLARE_API_TOKEN`: Dashboard > My Profile > API Tokens > Create Token
     - Template: "Custom token"
     - Permissions: Account:Cloudflare Pages:Edit (mínimo requerido)
   - `CLOUDFLARE_ACCOUNT_ID`: Dashboard > Right sidebar > Account ID

### Paso 2: Configurar Cloudflare Pages

#### 2.1 Crear Proyectos en Cloudflare

**IMPORTANTE**: Usamos Direct Upload via GitHub Actions, NO "Connect to Git"

**Proyecto 1: Staging**
1. Ve a Cloudflare Dashboard > Pages
2. Clic en "Create a project" > "Direct Upload"
3. Nombre del proyecto: `smartpasses-staging`
4. Upload un archivo temporal (será reemplazado por GitHub Actions)

**Proyecto 2: Production**
1. Crear segundo proyecto: "Create a project" > "Direct Upload"
2. Nombre del proyecto: `smartpasses-app`
3. Upload un archivo temporal (será reemplazado por GitHub Actions)

#### 2.2 Configuración de Build (Automática)
Los builds se manejan completamente via GitHub Actions:
- Build command: `npm run build`
- Build output directory: `dist/public`
- Deploy: Automatic via GitHub Actions

#### 2.3 Variables de Entorno en Cloudflare

**Para el proyecto STAGING (`smartpasses-staging`):**
1. Ve a smartpasses-staging > Settings > Environment variables
2. Agrega las 4 variables con valores de staging:
   - `WALLET_CLUB_PROGRAM_ID` = (staging program ID)
   - `WALLET_CLUB_API_KEY` = (staging API key)
   - `ANDROID_INSTALL_URL` = (staging install service)
   - `CHATGPT_BUILDER_ACCESS_TOKEN` = (OpenAI API key starting with sk-)
3. Environment: "Production and Preview"

**Para el proyecto PRODUCTION (`smartpasses-app`):**
1. Ve a smartpasses-app > Settings > Environment variables  
2. Agrega las 4 variables con valores de producción:
   - `WALLET_CLUB_PROGRAM_ID` = (production program ID)
   - `WALLET_CLUB_API_KEY` = (production API key)
   - `ANDROID_INSTALL_URL` = (production install service)
   - `CHATGPT_BUILDER_ACCESS_TOKEN` = (OpenAI API key starting with sk-)
3. Environment: "Production and Preview"

#### 2.4 Configuración de Dominio (Opcional)
1. Ve a Custom domains
2. Agrega tu dominio personalizado
3. Configura DNS según las instrucciones

### Paso 3: Configurar CI/CD

#### 3.1 Branch Strategy
- **`main`**: Despliegue a producción automático
- **`develop`**: Despliegue a staging automático  
- **Feature branches**: PR previews automáticos

#### 3.2 Workflows Incluidos
- `.github/workflows/cloudflare-deploy.yml`: Pipeline principal
- `.github/workflows/pr-preview.yml`: Previews de Pull Requests

### Paso 4: Primer Despliegue

1. **Push a la rama develop**
   ```bash
   git checkout develop
   git push origin develop
   ```
   - Esto trigueará despliegue a staging

2. **Verificar staging deployment**
   - Revisa GitHub Actions para logs del build
   - Visita la URL de staging proporcionada
   - Verifica que todas las funcionalidades funcionen

3. **Deploy a producción**
   ```bash
   git checkout main
   git merge develop
   git push origin main
   ```
   - Esto trigueará despliegue a producción

## 🔍 Verificación Post-Despliegue

### Checklist de Verificación

#### Frontend
- [ ] Aplicación carga correctamente
- [ ] Navegación entre páginas funciona
- [ ] Formulario de registro se muestra
- [ ] Detección de dispositivo funciona
- [ ] Estilos y tema se aplican correctamente

#### Backend (Cloudflare Functions)
- [ ] `/api/register` - Registro de usuarios
- [ ] `/api/android-link` - Generación de enlaces Android
- [ ] `/api/send-email` - Envío de emails
- [ ] `/api/send-install-url` - Envío de URLs
- [ ] `/api/send-device-type` - Detección de dispositivo
- [ ] `/api/loyalty-data` - Datos de loyalty (respuesta temporal)

#### Integraciones Externas
- [ ] SmartPasses API responde correctamente
- [ ] Android Install service genera enlaces
- [ ] ChatGPT Builder envía emails
- [ ] Headers de seguridad configurados

### URLs de Testing
```bash
# Endpoints de API para probar
curl https://tu-dominio.pages.dev/api/register \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"test@example.com","phone":"+1234567890"}'

curl https://tu-dominio.pages.dev/api/loyalty-data

# Verificar headers de seguridad
curl -I https://tu-dominio.pages.dev
```

## 🔧 Troubleshooting

### Problemas Comunes

#### Build Failures
**Error**: `Variables de entorno requeridas faltantes: WALLET_CLUB_PROGRAM_ID, WALLET_CLUB_API_KEY, ANDROID_INSTALL_URL, CHATGPT_BUILDER_ACCESS_TOKEN`
- **Causa**: Variables no configuradas en Cloudflare Pages
- **Solución**: Verificar que las 4 variables estén configuradas en AMBOS proyectos (staging y production) en Cloudflare Dashboard

#### Deploy Failures
**Error**: `Cloudflare API authentication failed`
- **Causa**: `CLOUDFLARE_API_TOKEN` inválido en GitHub Secrets
- **Solución**: Regenerar token en Cloudflare y actualizar en GitHub

#### Runtime Errors
**Error**: `SmartPasses API 401 Unauthorized`
- **Causa**: `WALLET_CLUB_API_KEY` inválido o incorrecto
- **Solución**: Verificar API key en SmartPasses Dashboard. Asegurar que usas Server Key (sk_live_ o sk_test_) no Public Key

**Error**: `Functions not found (404)`
- **Causa**: Funciones no se desplegaron correctamente
- **Solución**: Verificar que directorio `functions/` esté presente en build

#### Performance Issues
**Error**: Tiempos de respuesta lentos
- **Causa**: Cold starts en Cloudflare Functions
- **Solución**: Considerar Cloudflare Workers Paid plan para faster cold starts

### Logs y Debugging

#### Ver Logs de Cloudflare Functions
1. Cloudflare Dashboard > Tu proyecto > Functions
2. Selecciona función específica
3. Ve a "Real-time Logs"

#### Ver Logs de GitHub Actions
1. GitHub repo > Actions tab
2. Selecciona workflow run
3. Expande jobs para ver logs detallados

#### Verificar Performance
```bash
# Usar scripts incluidos para debugging
node scripts/validate-dependencies.js
./scripts/build-cloudflare.sh
```

## 📊 Monitoreo y Mantenimiento

### Métricas a Monitorear
- Uptime de la aplicación
- Latencia de API endpoints
- Error rates en Cloudflare Functions
- Uso de bandwidth y requests

### Actualizaciones y Rollbacks
- Los deployments son automáticos via GitHub Actions
- Para rollback: revertir commit en GitHub
- Para hotfix: push directo a `main` branch

### Limpieza Automática
- GitHub Actions limpia artifacts >7 días automáticamente
- PR previews se limpian al cerrar PRs
- No requiere mantenimiento manual

## 🔒 Seguridad

### Headers Configurados
- Content Security Policy (CSP)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

### Mejores Prácticas
- ✅ Secrets nunca en código fuente
- ✅ CORS configurado apropiadamente  
- ✅ HTTPS forzado
- ✅ API keys rotadas regularmente
- ✅ Environment separation (staging/production)

## 📞 Soporte

### Recursos Adicionales
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [GitHub Actions Documentation](https://docs.github.com/actions)
- [SmartPasses API Documentation](https://smartpasses.io/docs)

### Contacto para Issues
- Issues técnicos: Crear issue en GitHub repository
- Issues de SmartPasses: Contactar soporte de SmartPasses
- Issues de Cloudflare: Verificar Cloudflare Status page