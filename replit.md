# SmartPasses Digital Loyalty Cards App

## Overview

SmartPasses is a modern web application that enables users to register for digital loyalty cards and receive platform-specific installation instructions. The app integrates with the SmartPasses API to generate digital wallet passes, automatically detects user devices (iOS/Android/Desktop), and provides tailored installation flows with QR codes and email delivery. Built as a serverless application, it's designed for deployment on Cloudflare Pages with Functions handling the backend logic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern React features
- **Routing**: Wouter for lightweight client-side routing without the overhead of React Router
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query for server state management, caching, and API interactions
- **Form Handling**: React Hook Form with Zod validation for robust form management and schema validation
- **Device Detection**: Custom utility functions to identify iOS, Android, or desktop platforms
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Platform**: Cloudflare Pages Functions (serverless edge computing)
- **Runtime**: Node.js compatible with Cloudflare Workers edge runtime
- **API Structure**: File-based routing where `functions/api/*.ts` files automatically become `/api/*` endpoints
- **CORS Management**: Centralized CORS helper for consistent cross-origin request handling
- **Error Handling**: Structured error responses with proper HTTP status codes
- **Session Management**: Simplified stateless approach (no persistent sessions due to serverless constraints)

### Data Flow Design
1. **User Registration**: Frontend form submission → `/api/register` → SmartPasses API integration
2. **Device Detection**: Client-side detection → appropriate installation flow routing
3. **URL Processing**: Platform-specific URL modifications (Android requires proxy service)
4. **Email Integration**: Automated email notifications via ChatGPT Builder API
5. **QR Code Generation**: Client-side QR code rendering for easy mobile access

### External Service Integration Strategy
- **SmartPasses API**: Core loyalty card generation and user management
- **Android Installation Service**: Third-party proxy for Android wallet pass installation
- **ChatGPT Builder API**: Email automation and custom field management
- **Cloudflare Infrastructure**: Pages for hosting, Functions for backend, edge caching

### Security and Configuration
- **Environment Variables**: Server-side secrets management through Cloudflare environment variables
- **API Key Protection**: Backend-only API key usage, never exposed to frontend
- **Input Validation**: Zod schemas for all user inputs and API requests
- **CORS Policies**: Restrictive CORS configuration for API endpoints

## External Dependencies

### Core Platform Services
- **SmartPasses API** (`pass.smartpasses.io`): Primary service for digital loyalty card creation and management
- **Cloudflare Pages**: Static site hosting with edge optimization
- **Cloudflare Pages Functions**: Serverless backend runtime for API endpoints

### Third-Party Integrations
- **Android Installation Service**: External proxy service for Android wallet pass installation (custom endpoint)
- **ChatGPT Builder API** (`app.chatgptbuilder.io`): Email automation and custom field management for user communications

### Development and Build Tools
- **React Ecosystem**: React 18, TypeScript, Vite for frontend development
- **UI Framework**: Tailwind CSS, shadcn/ui, Radix UI primitives for component library
- **Validation**: Zod for schema validation, React Hook Form for form management
- **State Management**: TanStack Query for server state and caching
- **QR Code Generation**: qrcode.react for client-side QR code rendering

### Required Environment Variables
- `WALLET_CLUB_PROGRAM_ID`: SmartPasses program identifier
- `WALLET_CLUB_API_KEY`: SmartPasses API authentication key
- `ANDROID_INSTALL_URL`: Third-party Android installation service endpoint
- `CHATGPT_BUILDER_ACCESS_TOKEN`: ChatGPT Builder API authentication token

### Database Considerations
The application currently operates without a traditional database, relying on the SmartPasses API for data persistence. Drizzle is configured but not actively used - it may be added later for local data caching or session management if needed.