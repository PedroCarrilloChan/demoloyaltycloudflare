// Ejemplo de Cloudflare Pages Function para APIs de SmartPasses
// Los archivos en functions/api/ se mapean automáticamente a /api/*

interface Env {
  // Variables de entorno definidas en Cloudflare Pages
  WALLET_CLUB_PROGRAM_ID: string;
  WALLET_CLUB_API_KEY: string;
  ANDROID_INSTALL_URL: string;
  CHATGPT_BUILDER_ACCESS_TOKEN: string;
}

export async function onRequest(context: any): Promise<Response> {
  const { request, env } = context;
  
  // Ejemplo de validación de entorno
  if (!env.WALLET_CLUB_API_KEY) {
    return new Response(JSON.stringify({ 
      error: 'Configuración faltante' 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Ejemplo de manejo de métodos HTTP
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      }
    });
  }

  if (request.method === 'POST') {
    try {
      const body = await request.json();
      
      // Lógica de la API aquí
      return new Response(JSON.stringify({ success: true }), {
        headers: { 'Content-Type': 'application/json' }
      });
      
    } catch (error) {
      return new Response(JSON.stringify({ 
        error: 'Error interno del servidor' 
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  return new Response(JSON.stringify({ error: 'Método no permitido' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' }
  });
}

// NOTA: Las funciones reales se crearán en la siguiente tarea
// que convierte las rutas Express a Cloudflare Functions