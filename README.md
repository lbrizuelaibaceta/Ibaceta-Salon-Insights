# Salon Insights 🚀

Una aplicación web profesional y robusta diseñada para la gestión comercial de salones. Permite registrar, clasificar y reportar consultas de clientes recibidas a través de WhatsApp y llamadas telefónicas, optimizando el seguimiento de ventas.

## ✨ Características Principales

- **Registro Multi-canal:** Formularios especializados para consultas por WhatsApp (con detección de origen como Meta Ads) y llamadas.
- **Inteligencia de Usuario:** Autocompletado automático del nombre del vendedor y el salón basado en el perfil del usuario autenticado.
- **Dashboard Administrativo:** Panel exclusivo para administradores con visualización de métricas clave.
- **Reportes Avanzados:**
  - Filtrado por rango de fechas (Inicio - Fin).
  - Filtros por Salón, Canal y Nivel de Interés (Caliente, Templado, Frío, Erróneo).
- **Exportación de Datos:** Descarga de reportes filtrados en formato CSV para análisis en Excel o Google Sheets.
- **Seguridad de Nivel Empresarial:** Autenticación con Firebase Auth y roles de usuario gestionados en Firestore.
- **Interfaz Moderna:** Diseño responsivo y elegante utilizando Tailwind CSS y ShadCN UI.

## 🛠️ Tecnologías Utilizadas

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS, ShadCN UI.
- **Backend & Seguridad:** Firebase (Firestore, Authentication).
- **Iconografía:** Lucide React.
- **Despliegue sugerido:** Vercel.

## ⚙️ Configuración del Entorno

Para que la aplicación funcione, es necesario configurar las credenciales de Firebase en el archivo `src/lib/firebase.ts`.

Si despliegas en **Vercel**, recuerda configurar las siguientes Variables de Entorno:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## 👥 Roles de Usuario

1. **Vendedor:** Puede registrar nuevas consultas. Sus datos se asocian automáticamente a cada registro.
2. **Admin:** Acceso total al Dashboard y Reportes. El rol se asigna manualmente en la colección `users` de Firestore.

---
Desarrollado con ❤️ para optimizar la gestión de ventas.
