# Variables de Entorno - SmartPasses App

Este documento detalla todas las variables de entorno requeridas para el funcionamiento de la aplicación SmartPasses.

## 📋 Resumen de Variables

| Variable | Entorno | Requerida | Descripción |
|----------|---------|-----------|-------------|
| `WALLET_CLUB_PROGRAM_ID` | Production/Preview | ✅ Sí | ID del programa SmartPasses |
| `WALLET_CLUB_API_KEY` | Production/Preview | ✅ Sí | API key de SmartPasses |
| `ANDROID_INSTALL_URL` | Production/Preview | ✅ Sí | URL del servicio Android |
| `CHATGPT_BUILDER_ACCESS_TOKEN` | Production/Preview | ✅ Sí | Token ChatGPT Builder |
| `NODE_ENV` | Todas | ⚙️ Auto | Environment mode |

## 🔑 Variables de Producción

### `WALLET_CLUB_PROGRAM_ID`
**Tipo**: String  
**Requerida**: Sí  
**Ejemplo**: `"sp_program_abc123def456"`

**Descripción**: Identificador único del programa de loyalty cards en la plataforma SmartPasses.

**Dónde obtenerla**:
1. Inicia sesión en SmartPasses Dashboard
2. Ve a "Programs" o "Programas"
3. Selecciona tu programa de loyalty cards
4. Copia el "Program ID" desde la configuración

**Uso en la aplicación**:
- Endpoint `/api/register`: Identificar el programa al registrar usuarios
- Headers de autenticación con SmartPasses API
- Asociación de usuarios nuevos al programa correcto

**Errores comunes**:
- `Program not found`: Verificar que el ID sea correcto
- `Access denied`: Verificar permisos de la API key para este programa

---

### `WALLET_CLUB_API_KEY`
**Tipo**: String (Secret)  
**Requerida**: Sí  
**Ejemplo**: `"sk_live_abc123def456ghi789..."`

**Descripción**: Clave de API server-side para autenticación con SmartPasses. Permite crear usuarios, generar passes y acceder a datos del programa.

**Dónde obtenerla**:
1. SmartPasses Dashboard > "API Keys" o "Claves API"
2. Crear nueva clave o usar existente
3. **IMPORTANTE**: Usar "Server Key", NO "Public Key"
4. Copiar la clave completa (empieza con `sk_live_` o `sk_test_`)

**Uso en la aplicación**:
- Header `Authorization` en requests a SmartPasses API
- Endpoint `/api/register`: Crear nuevos usuarios en SmartPasses
- Autenticación para generar loyalty cards digitales

**Errores comunes**:
- `401 Unauthorized`: API key inválida o expirada
- `403 Forbidden`: Usando Public Key en lugar de Server Key
- `Invalid key format`: Key incompleta o corrupta

**Seguridad**:
- ⚠️ **NUNCA** exponer en frontend o logs
- 🔄 Rotar regularmente (cada 90 días recomendado)
- 🔒 Solo configurar en variables de entorno de servidor

---

### `ANDROID_INSTALL_URL`
**Tipo**: String (URL)  
**Requerida**: Sí  
**Ejemplo**: `"https://api.android-installer.example.com/v1"`

**Descripción**: URL del servicio externo que genera deep links y enlaces de instalación para dispositivos Android.

**Configuración típica**:
- URL base del servicio (sin trailing slash)
- Debe soportar requests POST con JSON
- Endpoint típico: `{ANDROID_INSTALL_URL}/generate-link`

**Uso en la aplicación**:
- Endpoint `/api/android-link`: Proxy a servicio de instalación
- Página AndroidInstall: Generar enlaces personalizados
- Retry logic con 3 intentos automáticos

**Formato de respuesta esperado**:
```json
{
  "url": "https://install.example.com/abc123",
  "expires_at": "2024-01-01T00:00:00Z"
}
```

**Errores comunes**:
- `Service unavailable`: URL incorrecta o servicio down
- `Timeout`: Servicio lento, ajustar timeout si necesario
- `Invalid response`: Servicio no devuelve formato JSON esperado

---

### `CHATGPT_BUILDER_ACCESS_TOKEN`
**Tipo**: String (Secret)  
**Requerida**: Sí  
**Ejemplo**: `"sk-abc123def456..."`

**Descripción**: OpenAI API key estándar, usado para generar contenido personalizado de emails con instrucciones de instalación.

**Dónde obtenerla**:
1. OpenAI Platform Dashboard (https://platform.openai.com)
2. Ve a "API Keys" (izquierda del dashboard)
3. Crear "Create new secret key"
4. Copiar token completo (empieza con `sk-`)

**NOTA**: Si usas un servicio específico de "ChatGPT Builder", contacta a tu proveedor de servicio para obtener el token correcto. La variable puede necesitar un valor específico según tu implementación.

**Uso en la aplicación**:
- Endpoint `/api/send-email`: Generar contenido de email
- Endpoint `/api/send-install-url`: Enviar URLs por email
- Personalización de mensajes según dispositivo del usuario

**Formato de requests**:
```json
{
  "prompt": "Generate email for iPhone installation...",
  "user_data": {
    "email": "user@example.com",
    "device": "ios"
  }
}
```

**Errores comunes**:
- `Invalid token`: Token expirado o incorrecto
- `Rate limit exceeded`: Demasiados requests, implementar rate limiting
- `Model not available`: Verificar acceso a ChatGPT Builder

**Limitaciones**:
- Rate limits por minuto/hora según plan OpenAI
- Costo por request según pricing de OpenAI
- Tiempo de respuesta variable (2-10 segundos típico)

---

## ⚙️ Variables Automáticas

### `NODE_ENV`
**Tipo**: String  
**Valores**: `"development"` | `"production"`  
**Configuración**: Automática en Cloudflare Pages

**Comportamiento por entorno**:
- `development`: Logging detallado, error traces
- `production`: Logging mínimo, respuestas optimizadas

**No requiere configuración manual**.

---

## 🔧 Configuración en Cloudflare Pages

### Configurar Variables por Environment

**STAGING Project (`smartpasses-staging`)**:
1. Ve a Cloudflare Dashboard > Pages > smartpasses-staging
2. Settings > Environment variables
3. Agrega variables con valores de staging/test:

```bash
WALLET_CLUB_PROGRAM_ID = sp_staging_abc123
WALLET_CLUB_API_KEY = sk_test_def456... (test key)
ANDROID_INSTALL_URL = https://staging-api.android-service.com/v1
CHATGPT_BUILDER_ACCESS_TOKEN = sk-test789abc... (test OpenAI key)
```

**PRODUCTION Project (`smartpasses-app`)**:
1. Ve a Cloudflare Dashboard > Pages > smartpasses-app
2. Settings > Environment variables
3. Agrega variables con valores de producción:

```bash
WALLET_CLUB_PROGRAM_ID = sp_production_abc123
WALLET_CLUB_API_KEY = sk_live_def456... (live key)
ANDROID_INSTALL_URL = https://api.android-service.com/v1
CHATGPT_BUILDER_ACCESS_TOKEN = sk-live789abc... (production OpenAI key)
```

**Para ambos proyectos**: Environment = "Production and Preview"

### Verificar Configuración
Después de configurar, verifica en logs de despliegue:
```bash
# En logs de Cloudflare Functions verás:
✅ Variables de entorno configuradas correctamente
# En lugar de:
❌ Variables de entorno requeridas faltantes: ...
```

---

## 🚨 Troubleshooting

### Error: Variables Faltantes
```bash
❌ Variables de entorno requeridas faltantes: WALLET_CLUB_PROGRAM_ID, WALLET_CLUB_API_KEY
```

**Solución**:
1. Verificar que variables estén configuradas en Cloudflare Pages
2. Verificar nombres exactos (case-sensitive)
3. Verificar que esté seleccionado "Production and Preview"
4. Re-desplegar aplicación después de configurar

### Error: API Authentication Failed
```bash
❌ SmartPasses API responded with 401 Unauthorized
```

**Solución**:
1. Verificar `WALLET_CLUB_API_KEY` es válida
2. Verificar que es Server Key (empieza con `sk_`)
3. Verificar que la key tiene permisos para el programa
4. Verificar que la key no ha expirado

### Error: Service Unavailable
```bash
❌ Android install service not available
```

**Solución**:
1. Verificar `ANDROID_INSTALL_URL` es correcta
2. Verificar que el servicio está funcionando
3. Verificar conectividad desde Cloudflare Functions

---

## 🔒 Seguridad y Mejores Prácticas

### ✅ Buenas Prácticas
- Usar variables de entorno para todos los secrets
- Rotar API keys regularmente
- Nunca commitear secrets en código
- Usar diferentes keys para staging y production
- Monitorear uso de APIs para detectar anomalías

### ❌ Evitar
- Hardcodear secrets en código
- Compartir API keys por email/chat
- Usar production keys en development
- Loggear valores de secrets
- Exponer secrets en frontend

### 🔄 Rotación de Keys
1. Generar nueva key en servicio correspondiente
2. Actualizar variable en Cloudflare Pages
3. Verificar que aplicación funciona correctamente
4. Desactivar key anterior
5. Monitorear por 24-48 horas

### 📊 Monitoreo
- Rate limits de APIs
- Errores de autenticación en logs
- Latencia de servicios externos
- Uptime de servicios dependientes