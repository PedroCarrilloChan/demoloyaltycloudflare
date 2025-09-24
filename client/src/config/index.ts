export const config = {
  // SmartPasses API Configuration (anteriormente Wallet Club)
  // NOTA: La API key se maneja solo en el servidor por seguridad
  walletClub: {
    programId: import.meta.env.VITE_WALLET_CLUB_PROGRAM_ID || "",
    baseUrl: "https://pass.smartpasses.io/api/v1",
  },
  // Company branding
  branding: {
    logoUrl: import.meta.env.VITE_COMPANY_LOGO_URL || "https://walletclub.s3.us-east-1.amazonaws.com/logoSmartPasses.jpg", // URL del logo de la empresa
    name: import.meta.env.VITE_COMPANY_NAME || "SmartPasses", // Nombre de la empresa actualizado
    primaryColor: "hsl(213 100% 50%)", // Color primario (azul del logo)
    secondaryColor: "hsl(149 53% 38%)", // Color secundario (verde del "Passes")
    tertiaryColor: "hsl(0 0% 25%)", // Color terciario (gris oscuro de "Smart")
    accentColor: "hsl(45 100% 50%)", // Color de acento (amarillo de la estrella)
    heroUrl: import.meta.env.VITE_HERO_IMAGE_URL, // URL de la imagen de fondo del hero
    bottomImageUrl: import.meta.env.VITE_BOTTOM_IMAGE_URL, // URL de la imagen inferior
  },
  // External services - Todas las llamadas externas se manejan a través del backend por seguridad
  // No se exponen URLs de servicios externos al frontend
  // API endpoints
  api: {
    register: "/api/register",
    loyaltyData: "/api/loyalty-data",
    androidLink: "/api/android-link",
  }
};

// Tipos para TypeScript
export type Config = typeof config;