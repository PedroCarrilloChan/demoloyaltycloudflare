// Cloudflare Pages Function para proxy de enlaces Android
// Maneja POST /api/android-link con retry logic

import { createCorsResponse, createCorsOptionsResponse } from './_cors-helper';

interface Env {
  ANDROID_INSTALL_URL: string;
  NODE_ENV?: string;
}

// Helper function para implementar delay
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  // Validar que la URL del servicio Android esté configurada
  if (!env.ANDROID_INSTALL_URL) {
    console.error('ANDROID_INSTALL_URL no configurada');
    return createCorsResponse({ 
      error: 'Servicio de instalación Android no disponible - configuración faltante' 
    }, 500);
  }

  try {
    const body = await request.json() as { url?: string };
    const { url } = body;

    if (!url) {
      return createCorsResponse({ 
        error: 'URL es requerida' 
      }, 400);
    }

    // Configuración de reintentos
    const maxRetries = 3;
    let retryCount = 0;
    let lastError: Error | null = null;

    while (retryCount < maxRetries) {
      try {
        if (env.NODE_ENV !== 'production') {
          console.log(`Proxy: Intento ${retryCount + 1}/${maxRetries} - Iniciando request a servicio Android`);
        }

        // Usar AbortController para timeout manual (15 segundos)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);
        
        const response = await fetch(env.ANDROID_INSTALL_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            originalLink: url
          }),
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);

        if (env.NODE_ENV !== 'production') {
          console.log('Proxy: Status de respuesta:', response.status);
        }

        // Si la respuesta no es exitosa, leer error sin logear contenido sensible
        if (!response.ok) {
          try {
            await response.text(); // Consumir el body pero no logearlo
          } catch (e) {
            // Error al leer response
          }
          
          console.error('Proxy: Error status:', response.status, response.statusText);
          throw new Error(`Error del servidor: ${response.status} ${response.statusText}`);
        }

        // Intentar parsear la respuesta como JSON
        let data;
        try {
          data = await response.json();
        } catch (e) {
          console.error('Proxy: Error al parsear respuesta JSON');
          throw new Error('Error al parsear la respuesta del servidor');
        }

        if (env.NODE_ENV !== 'production') {
          console.log('Proxy: Respuesta exitosa obtenida');
        }

        // Verificar que la respuesta tenga la estructura esperada
        if (!data || typeof data !== 'object' || !('passwalletLink' in data)) {
          throw new Error('Respuesta del servidor incompleta o malformada');
        }

        return createCorsResponse(data);

      } catch (error) {
        console.error(`Proxy: Error en intento ${retryCount + 1}/${maxRetries}:`, error instanceof Error ? error.message : 'Error desconocido');
        lastError = error instanceof Error ? error : new Error('Error desconocido');
        
        // Si no es el último intento, esperar antes de reintentar con backoff exponencial
        if (retryCount < maxRetries - 1) {
          const backoffMs = Math.pow(2, retryCount) * 1000;
          if (env.NODE_ENV !== 'production') {
            console.log(`Proxy: Esperando ${backoffMs}ms antes del siguiente intento...`);
          }
          await delay(backoffMs);
          retryCount++;
        } else {
          // Último intento fallido, devolver error
          console.error('Proxy: Todos los intentos fallidos');
          return createCorsResponse({ 
            error: lastError.message || 'Error al generar link para Android después de múltiples intentos' 
          }, 500);
        }
      }
    }

    // Este código nunca debería ejecutarse, pero por seguridad
    return createCorsResponse({ 
      error: 'Error inesperado en el procesamiento' 
    }, 500);

  } catch (error) {
    console.error('Error general en android-link:', error instanceof Error ? error.message : 'Error desconocido');
    return createCorsResponse({ 
      error: 'Error interno del servidor' 
    }, 500);
  }
}

export async function onRequestOptions(): Promise<Response> {
  return createCorsOptionsResponse();
}