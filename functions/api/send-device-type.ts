// Cloudflare Pages Function para envío de tipo de dispositivo
// Maneja POST /api/send-device-type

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
      error: 'Servicio de device type no disponible - configuración faltante' 
    }, 500);
  }

  try {
    const body = await request.json() as { deviceType?: string };
    const { deviceType } = body;

    if (!deviceType) {
      return createCorsResponse({ 
        error: 'Tipo de dispositivo es requerido' 
      }, 400);
    }

    if (env.NODE_ENV !== 'production') {
      console.log('Enviando tipo de dispositivo');
    }

    const response = await fetch('https://app.chatgptbuilder.io/api/users/1000044530155158501/custom_fields/829951', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'X-ACCESS-TOKEN': env.CHATGPT_BUILDER_ACCESS_TOKEN,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `value=${encodeURIComponent(deviceType)}`
    });

    if (!response.ok) {
      throw new Error('Error al enviar el tipo de dispositivo');
    }

    return createCorsResponse({ success: true });

  } catch (error) {
    console.error('Error al enviar tipo de dispositivo:', error instanceof Error ? error.message : 'Error desconocido');
    return createCorsResponse({ 
      error: error instanceof Error ? error.message : 'Error al enviar el tipo de dispositivo' 
    }, 500);
  }
}

export async function onRequestOptions(): Promise<Response> {
  return createCorsOptionsResponse();
}