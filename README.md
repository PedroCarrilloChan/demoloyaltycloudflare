# SmartPasses Digital Loyalty Cards App

Una aplicación web moderna para registro y gestión de loyalty cards digitales, integrada con SmartPasses API y servicios de instalación móvil.

## 🚀 Características

- **Registro de usuarios** con formulario intuitivo
- **Detección automática de dispositivo** (iOS/Android/Desktop)
- **Loyalty cards digitales** via SmartPasses API
- **Enlaces de instalación** personalizados para cada plataforma
- **Emails automatizados** con instrucciones de instalación
- **Interfaz responsive** optimizada para móvil y desktop

## 🏗️ Arquitectura

### Frontend
- **React 18** con TypeScript
- **Wouter** para routing client-side
- **Tailwind CSS** + **shadcn/ui** para diseño
- **TanStack Query** para gestión de estado y cache
- **React Hook Form** + **Zod** para validación

### Backend
- **Cloudflare Functions** (serverless)
- **SmartPasses API** para loyalty cards
- **ChatGPT Builder API** para emails personalizados
- **Android Install Service** para deep links

### Deployment
- **Cloudflare Pages** para hosting
- **GitHub Actions** para CI/CD automatizado
- **Environment variables** para configuración segura

## 📁 Estructura del Proyecto

```
smartpasses-app/
├── client/src/           # Frontend React
│   ├── components/       # Componentes UI
│   ├── pages/           # Páginas de la aplicación
│   ├── lib/             # Utilidades y API client
│   └── hooks/           # React hooks personalizados
├── functions/api/        # Cloudflare Functions (backend)
│   ├── register.ts      # Registro de usuarios
│   ├── android-link.ts  # Enlaces Android
│   ├── send-email.ts    # Envío de emails
│   └── ...              # Otras funciones API
├── scripts/             # Scripts de build y validación
├── .github/workflows/   # CI/CD con GitHub Actions
├── wrangler.toml        # Configuración Cloudflare
├── _redirects          # Reglas SPA routing
└── _headers            # Headers de seguridad
```

## 🛠️ Desarrollo Local

### Prerrequisitos
- Node.js 18+
- npm o yarn
- Variables de entorno configuradas (ver [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md))

### Instalación
```bash
git clone <repository-url>
cd smartpasses-app
npm install
```

### Variables de Entorno
```bash
# Crear archivo .env.local
WALLET_CLUB_PROGRAM_ID=your_program_id
WALLET_CLUB_API_KEY=your_api_key
ANDROID_INSTALL_URL=your_android_service_url
CHATGPT_BUILDER_ACCESS_TOKEN=your_chatgpt_token
```

### Ejecutar en Desarrollo
```bash
npm run dev
# Aplicación disponible en http://localhost:5000
```

### Scripts Disponibles
```bash
npm run build              # Build para producción
npm run check              # Type checking
npm run db:push            # Actualizar schema de DB (si aplicable)

# Scripts personalizados
./scripts/build-cloudflare.sh       # Build optimizado para Cloudflare
node scripts/validate-dependencies.js  # Validar compatibilidad
```

## 🚀 Despliegue

### Despliegue Rápido
1. Fork este repositorio
2. Configura secrets en GitHub (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID)
3. Crea 2 proyectos en Cloudflare Pages (staging y production)
4. Configura variables de entorno en cada proyecto
5. ¡Listo! Deploy automático via GitHub Actions

### Guía Completa
Ver [DEPLOYMENT.md](DEPLOYMENT.md) para instrucciones detalladas de:
- Configuración de Cloudflare Pages
- Setup de GitHub Actions
- Variables de entorno requeridas
- Troubleshooting común

### Variables de Entorno
Ver [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md) para documentación completa de:
- Todas las variables requeridas
- Dónde obtener cada API key
- Configuración en Cloudflare Pages
- Troubleshooting de autenticación

## 🔧 API Endpoints

### Frontend Routes
- `/` - Página principal con formulario de registro
- `/loading` - Página de carga con detección de dispositivo
- `/android-install` - Instrucciones para Android
- `/iphone-install` - Instrucciones para iPhone  
- `/thank-you` - Página de confirmación

### Backend API (Cloudflare Functions)
- `POST /api/register` - Registrar usuario en SmartPasses
- `POST /api/android-link` - Generar enlaces de instalación Android
- `POST /api/send-email` - Enviar email con instrucciones
- `POST /api/send-install-url` - Enviar URL de instalación
- `POST /api/send-device-type` - Procesar tipo de dispositivo
- `GET /api/loyalty-data` - Obtener datos de loyalty (temporal)

## 🔐 Seguridad

### Headers Configurados
- **Content Security Policy (CSP)** endurecido
- **X-Frame-Options**: DENY
- **X-Content-Type-Options**: nosniff
- **Referrer-Policy**: strict-origin-when-cross-origin

### Mejores Prácticas Implementadas
- ✅ Secrets en variables de entorno
- ✅ CORS configurado apropiadamente
- ✅ HTTPS forzado via Cloudflare
- ✅ Input validation en todos los endpoints
- ✅ Error handling sin exposición de datos sensibles

## 🧪 Testing y Validación

### Scripts de Validación
```bash
# Validar dependencias para Cloudflare
node scripts/validate-dependencies.js

# Test de build completo
./scripts/build-cloudflare.sh

# Verificar estructura del proyecto
npm run check
```

### Testing Manual
```bash
# Test de API endpoints
curl -X POST https://tu-dominio.pages.dev/api/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Test","lastName":"User","email":"test@example.com","phone":"+1234567890"}'
```

## 📊 Performance

### Optimizaciones Implementadas
- **Code splitting** automático con Vite
- **Asset optimization** (minificación, tree-shaking)
- **Cloudflare CDN** global
- **Serverless functions** con cold start optimizado
- **Cache headers** configurados apropiadamente

### Métricas Típicas
- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <2.5s
- **Core Web Vitals**: Optimizado para green scores

## 🔄 CI/CD

### Workflows Automatizados
- **Validation**: Dependencias y type checking
- **Build**: Optimización para producción
- **Deploy**: Staging en `develop`, Production en `main`
- **PR Previews**: Deploy automático para cada PR
- **Cleanup**: Limpieza automática de artifacts y previews

### Branch Strategy
- `main` → Production deployment
- `develop` → Staging deployment  
- Feature branches → PR previews

## 📚 Documentación

### Archivos de Documentación
- [DEPLOYMENT.md](DEPLOYMENT.md) - Guía completa de despliegue
- [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md) - Variables de entorno
- [.github/README.md](.github/README.md) - Configuración de CI/CD
- [.cloudflareoptimize](.cloudflareoptimize) - Optimizaciones aplicadas

### APIs Externas
- [SmartPasses API Documentation](https://smartpasses.io/docs)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [ChatGPT Builder API](https://platform.openai.com/docs)

## 🆘 Soporte y Troubleshooting

### Problemas Comunes
Ver [DEPLOYMENT.md](DEPLOYMENT.md) sección "Troubleshooting" para:
- Errores de build
- Problemas de deployment  
- Errores de API
- Issues de performance

### Debugging
```bash
# Logs de Cloudflare Functions
# Ver en Cloudflare Dashboard > Pages > Functions > Real-time Logs

# Logs de GitHub Actions
# Ver en GitHub > Actions tab > Workflow runs

# Build local debugging
./scripts/build-cloudflare.sh
```

### Recursos de Ayuda
- GitHub Issues para bugs del proyecto
- Cloudflare Community para issues de hosting
- SmartPasses Support para problemas de API

## 🤝 Contribuir

### Development Workflow
1. Fork el repositorio
2. Crear feature branch desde `develop`
3. Hacer cambios y testing local
4. Crear PR hacia `develop`
5. Review automático + manual
6. Merge y deploy a staging
7. Promote a production via PR `develop` → `main`

### Code Style
- TypeScript estricto
- ESLint + Prettier configurados
- Shadcn/ui components preferidos
- Tailwind para estilos
- React hooks patterns

## 📄 License

MIT License - ver [LICENSE](LICENSE) para detalles.

---

**Desarrollado para SmartPasses** - Simplificando loyalty cards digitales 🎯