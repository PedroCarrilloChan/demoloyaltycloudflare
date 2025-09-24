// Cloudflare Pages Function para obtener datos de lealtad
// Maneja GET /api/loyalty-data
// NOTA: Implementación simplificada sin sesiones - devuelve mensaje para usar localStorage

import { createCorsResponse, createCorsOptionsResponse } from './_cors-helper';

interface Env {
  NODE_ENV?: string;
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  try {
    if (env.NODE_ENV !== 'production') {
      console.log('Request para datos de lealtad');
    }

    // SOLUCIÓN TEMPORAL: En Cloudflare Pages Functions no tenemos sesiones Express.
    // Para mantener compatibilidad con AndroidInstall.tsx e IphoneInstall.tsx,
    // devolvemos datos temporales que permiten que el frontend funcione.
    // 
    // TODO: Implementar KV Storage para sesiones reales o actualizar frontend
    // para usar datos directamente desde /api/register
    
    // Datos temporales que satisfacen lo que espera el frontend
    // NOTA: Estos datos solo se usan si no hay datos reales en localStorage
    const tempLoyaltyData = {
      email: 'user@example.com',
      customerNumber: 'TEMP-' + Date.now(),
      firstName: 'Usuario',
      lastName: 'Temporal',
      card: {
        url: 'https://pass.smartpasses.io/pass/demo-' + Date.now() + '.pkpass'
      }
    };

    return createCorsResponse(tempLoyaltyData);

    // TODO: Implementación completa con KV Storage
    // const sessionId = getCookieValue(request, 'session_id');
    // if (!sessionId) {
    //   return new Response(JSON.stringify({ error: 'Sesión no encontrada' }), {
    //     status: 404,
    //     headers: { 'Content-Type': 'application/json' }
    //   });
    // }
    //
    // const loyaltyData = await env.SESSION_KV.get(`session:${sessionId}`, 'json');
    // if (!loyaltyData) {
    //   return new Response(JSON.stringify({ error: 'No se encontraron datos de lealtad' }), {
    //     status: 404,
    //     headers: { 'Content-Type': 'application/json' }
    //   });
    // }
    //
    // return new Response(JSON.stringify(loyaltyData), {
    //   headers: { 'Content-Type': 'application/json' }
    // });

  } catch (error) {
    console.error('Error al obtener datos de lealtad:', error instanceof Error ? error.message : 'Error desconocido');
    return createCorsResponse({ 
      error: 'Error interno del servidor' 
    }, 500);
  }
}

export async function onRequestOptions(): Promise<Response> {
  return createCorsOptionsResponse();
}

// Helper function para extraer cookies (para implementación futura)
// function getCookieValue(request: Request, name: string): string | null {
//   const cookieHeader = request.headers.get('Cookie');
//   if (!cookieHeader) return null;
//   
//   const cookies = cookieHeader.split(';').map(c => c.trim());
//   for (const cookie of cookies) {
//     const [key, value] = cookie.split('=');
//     if (key === name) {
//       return decodeURIComponent(value);
//     }
//   }
//   return null;
// }