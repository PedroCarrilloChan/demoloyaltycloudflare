// Cloudflare Pages Function para registro de usuarios
// Maneja POST /api/register

import { createCorsResponse, createCorsOptionsResponse } from './_cors-helper';

interface Env {
  WALLET_CLUB_PROGRAM_ID: string;
  WALLET_CLUB_API_KEY: string;
  NODE_ENV?: string;
}

interface RegistrationRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

interface SmartPassesError {
  field: string;
  reasons: string[];
}

interface SmartPassesResponse {
  errors?: SmartPassesError[];
  message?: string;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  try {
    // Validar que las credenciales de SmartPasses estén configuradas
    if (!env.WALLET_CLUB_PROGRAM_ID || !env.WALLET_CLUB_API_KEY) {
      console.error('WALLET_CLUB_PROGRAM_ID o WALLET_CLUB_API_KEY no configurados');
      return createCorsResponse({ 
        success: false,
        error: 'Servicio de registro no disponible - configuración faltante' 
      }, 500);
    }

    const body = await request.json() as RegistrationRequest;
    const { firstName, lastName, email, phone } = body;

    if (!firstName || !lastName || !email || !phone) {
      return createCorsResponse({ 
        success: false,
        error: 'Faltan campos requeridos' 
      }, 400);
    }

    if (env.NODE_ENV !== 'production') {
      console.log('Procesando registro de usuario');
    }

    const requestBody = {
      firstName,
      lastName,
      email,
      phone
    };

    if (env.NODE_ENV !== 'production') {
      console.log('Enviando request a SmartPasses API');
    }

    const response = await fetch(
      `https://pass.smartpasses.io/api/v1/loyalty/programs/${env.WALLET_CLUB_PROGRAM_ID}/customers`, 
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': env.WALLET_CLUB_API_KEY
        },
        body: JSON.stringify(requestBody)
      }
    );

    // Proteger JSON parsing en caso de que SmartPasses devuelva non-JSON en 5xx
    let responseData: SmartPassesResponse;
    try {
      responseData = await response.json() as SmartPassesResponse;
    } catch (e) {
      console.error('Error al parsear respuesta JSON de SmartPasses');
      return createCorsResponse({
        success: false,
        error: 'Error en el registro. Por favor intente nuevamente.'
      }, 500);
    }
    
    if (env.NODE_ENV !== 'production') {
      console.log('Response status de SmartPasses API:', response.status);
    }

    if (!response.ok) {
      console.error('Error en SmartPasses API - Status:', response.status);

      // Verificar que responseData tenga la estructura esperada
      if (responseData && typeof responseData === 'object' && 'errors' in responseData && Array.isArray(responseData.errors)) {
        // Errores específicos para número de teléfono ya registrado
        const hasPhoneTakenError = responseData.errors.some(
          error => error.field === 'phone' && Array.isArray(error.reasons) && error.reasons.includes('Phone number already taken')
        );
        
        if (hasPhoneTakenError) {
          return createCorsResponse({
            success: false,
            error: 'Este número de teléfono ya está registrado'
          }, 400);
        }

        // Errores de correo electrónico
        const hasEmailError = responseData.errors.some(
          error => error.field === 'email'
        );
        
        if (hasEmailError) {
          return createCorsResponse({
            success: false,
            error: 'Por favor ingrese un correo electrónico válido'
          }, 400);
        }

        // Errores de teléfono
        const hasPhoneError = responseData.errors.some(
          error => error.field === 'phone'
        );
        
        if (hasPhoneError) {
          return createCorsResponse({
            success: false,
            error: 'Por favor ingrese un número de teléfono válido'
          }, 400);
        }
      }

      // Error genérico si no podemos determinar el tipo específico
      return createCorsResponse({
        success: false,
        error: responseData && typeof responseData === 'object' && 'message' in responseData 
          ? responseData.message 
          : 'Error en el registro. Por favor intente nuevamente.'
      }, 400);
    }

    // NOTA: En Cloudflare Pages Functions no hay sesiones persistentes como en Express
    // Los datos de loyalty deben ser devueltos directamente o almacenados en KV
    // Por ahora, devolvemos success y los datos se obtienen por separado
    
    return createCorsResponse({ 
      success: true,
      // En Cloudflare, no tenemos sesiones, así que devolvemos los datos directamente
      // Esto reemplaza la funcionalidad de req.session.loyaltyData
      data: responseData
    });

  } catch (error) {
    console.error('Error en registro:', error instanceof Error ? error.message : 'Error desconocido');
    return createCorsResponse({ 
      success: false,
      error: 'Error en el registro. Por favor intente nuevamente.' 
    }, 500);
  }
}

export async function onRequestOptions(): Promise<Response> {
  return createCorsOptionsResponse();
}