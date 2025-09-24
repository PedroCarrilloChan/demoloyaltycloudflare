// Cloudflare Pages Function para envío de URLs de instalación
// Maneja POST /api/send-install-url

import { createCorsResponse, createCorsOptionsResponse } from './_cors-helper';

interface Env {
  CHATGPT_BUILDER_ACCESS_TOKEN: string;
  NODE_ENV?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  // Validar que el token esté configurado
  if (!env.CHATGPT_BUILDER_ACCESS_TOKEN) {
    console.error('CHATGPT_BUILDER_ACCESS_TOKEN no configurado');
    return createCorsResponse({ 
      error: 'Servicio de URL no disponible - configuración faltante' 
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

    if (env.NODE_ENV !== 'production') {
      console.log('Enviando URL de instalación');
    }

    const response = await fetch('https://app.chatgptbuilder.io/api/users/1000044530155158501/custom_fields/255992', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'X-ACCESS-TOKEN': env.CHATGPT_BUILDER_ACCESS_TOKEN,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `value=${encodeURIComponent(url)}`
    });

    if (!response.ok) {
      throw new Error('Error al enviar la URL de instalación');
    }

    return createCorsResponse({ success: true });

  } catch (error) {
    console.error('Error al enviar URL:', error instanceof Error ? error.message : 'Error desconocido');
    return createCorsResponse({ 
      error: error instanceof Error ? error.message : 'Error al enviar la URL' 
    }, 500);
  }
}

export async function onRequestOptions(): Promise<Response> {
  return createCorsOptionsResponse();
}