# EquilibrIA

EquilibrIA es una plataforma web para atención psicológica. Su propósito es acercar a las personas a profesionales de salud mental en Colombia y Latinoamérica, con una interfaz serena y clara.

> **Estado actual:** prototipo en desarrollo. Todavía no hay backend conectado y los listados, las métricas y los usuarios son datos ficticios de ejemplo. No hay despliegue publicado.

## Cómo ejecutarlo

Necesitas Node.js y npm instalados.

```bash
npm install
npm run dev
```

El servidor de desarrollo queda disponible en `http://localhost:5173`.

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias del proyecto. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Genera la compilación de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación generada. |

## Estructura de carpetas

- `src/main.jsx` y `src/index.css`: punto de entrada y estilos globales.
- `src/app/`: rutas y proveedores globales (`App.jsx`, `App.css`).
- `src/features/auth/`: inicio de sesión, registro, contexto de autenticación y ruta protegida.
- `src/features/landing/`: página de inicio y sus estilos.
- `src/features/patient/`: panel del paciente.
- `src/features/psychologist/`: panel de la psicóloga.
- `src/shared/components/`: componentes compartidos (botones, tarjetas, campos, encabezado, pie e iconos).
- `src/shared/assets/`: logo de EquilibrIA y logotipos de AutoDev.
- `public/` y `src/assets/`: archivos estáticos heredados de la plantilla de Vite, pendientes de limpieza.
- `docs/`, `supabase/` y `tests/`: espacios preparados para documentación, base de datos y pruebas.
- `MEMORY/`: contexto, decisiones, progreso y diseño del proyecto.

Las convenciones de trabajo están en [AGENTS.md](AGENTS.md) y el historial del proyecto en la carpeta [MEMORY/](MEMORY/).

## Seguridad

Este repositorio es público: nunca subas archivos `.env` ni valores reales de claves, tokens o contraseñas. Tampoco publiques datos reales de pacientes en código, ejemplos, pruebas ni capturas; usa solo datos ficticios. El archivo `.env.example` es únicamente una referencia y no contiene valores.

## Crédito

Desarrollado por AutoDev.
