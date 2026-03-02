# Ibaceta Salon Insights 🚀

Una aplicación web profesional diseñada para la gestión comercial y registro de consultas de clientes para los salones de Ibaceta.

## ✨ Características Principales

- **Registro de Consultas:** Formularios especializados para WhatsApp (Meta Ads) y llamadas telefónicas.
- **Gestión de Usuarios:** Roles de Vendedor y Administrador con autenticación segura de Firebase.
- **Autocompletado Inteligente:** Detección automática del vendedor y su salón asociado según la sesión iniciada.
- **Panel Administrativo (Dashboard):** Visualización de métricas y acceso a reportes detallados.
- **Reportes y Exportación:** Filtrado por rango de fechas, salón y canal, con descarga de datos en formato CSV.
- **Interfaz Moderna:** Diseño responsivo con Tailwind CSS y ShadCN UI.

## 🛠️ Tecnologías Utilizadas

- **Frontend:** Next.js 15 (App Router), React, Tailwind CSS.
- **Backend/Base de Datos:** Firebase Firestore & Authentication.
- **Componentes UI:** ShadCN UI & Lucide Icons.

## ⚙️ Configuración

La aplicación utiliza variables de entorno para las credenciales de Firebase. Asegúrate de configurar las siguientes variables en tu plataforma de despliegue (Vercel/GitHub):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

---
Desarrollado para optimizar el seguimiento de ventas en Salones Ibaceta.
