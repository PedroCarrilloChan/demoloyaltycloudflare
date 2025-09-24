// Helper para manejo consistente de CORS en todas las funciones

export function createCorsResponse(body: any, status: number = 200, additionalHeaders: Record<string, string> = {}): Response {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '3600',
    'Vary': 'Origin',
    ...additionalHeaders
  };

  return new Response(JSON.stringify(body), {
    status,
    headers
  });
}

export function createCorsOptionsResponse(): Response {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '3600',
      'Vary': 'Origin'
    }
  });
}