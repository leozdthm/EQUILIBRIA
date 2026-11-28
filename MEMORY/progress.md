# Progreso del proyecto

Última actualización: 2026-11-27

## Hecho
- Repositorio creado en GitHub y sitio base subido a `main`.
- `AGENTS.md` y `MEMORY/` creados con la plantilla del proyecto (incluye `design.md`).
- Reorganización aplicada en la rama `refactor/estructura-carpetas`: `src/app/`, `src/features/{auth,landing,patient,psychologist}` y `src/shared/assets/`; `main.jsx` e `index.css` siguen en la raíz de `src/`.
- Creadas `supabase/`, `tests/` y `docs/` con `.gitkeep`.
- Actualizados `AGENTS.md`, `MEMORY/decisions.md` y la ruta del logo en `MEMORY/design.md`.
- Corregido el error de lint en la rama `fix/lint-useauth`: `useAuth` y `AuthContext` viven ahora en `src/features/auth/useAuth.js`.

## En curso
- Revisar y ajustar los ficheros de contexto.
- Registrar las funcionalidades nuevas (videollamadas y asistente de IA) y aclarar los puntos por confirmar.

## Pendiente (en orden)
1. Preparar los prompts para el agente del rediseño del sitio (incluye las pantallas nuevas).
2. Completar `MEMORY/design.md` (paleta, tipografía, componentes).
3. Rediseñar el sitio (el diseño actual es genérico y simple).
4. Backend: login, registro y roles conectados a Supabase.
5. Definir el diseño técnico de las videollamadas.
6. Definir el diseño técnico del asistente de IA y cómo lo monitorea el profesional.
7. Reemplazar el `README.md` de la plantilla de Vite por uno propio.
8. Agregar `.env` al `.gitignore`.
9. Limpiar `src/assets/react.svg` (sobrante de la plantilla de Vite; no se borró en este refactor).
10. Crear el harness de pruebas: pruebas unitarias, pruebas de punta a punta de los flujos principales, pruebas que verifiquen que un paciente no puede leer datos de otro, y revisión automática (lint, build y pruebas) en cada push.
11. Definir el despliegue.

## Por verificar
- Que el `.git` sobrante de la carpeta padre en el equipo de Leon ya fue eliminado.

## Verificación del refactor (2026-11-27)
- `npm run build`: correcto al final de cada grupo (51 módulos transformados, logo incluido).
- `npm run lint`: 1 error preexistente sin cambios (`react-refresh/only-export-components` en `AuthContext.jsx:60`); no aparecieron errores nuevos.
- `npm run dev` recorrido en Chrome headless: inicio y login cargan con el logo; login como `paciente@equilibria.com` abre `/dashboard-paciente` y login como `luisa@equilibria.com` abre `/dashboard-psicologa`; `/register` muestra el formulario y lo envía, pero no redirige por la lógica previa del prototipo (`register` llama a `login` con `users` aún no actualizado); `/dashboard-paciente` sin sesión redirige a `/login`. Sin errores en consola.

## Verificación del fix de lint (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (52 módulos transformados).
- `npm run dev` recorrido en Chrome headless: `/dashboard-paciente` sin sesión redirige a `/login`; login como `paciente@equilibria.com` abre el panel del paciente; login como `luisa@equilibria.com` abre el panel de la psicóloga. Logos cargados y sin errores en consola.

## Errores
- **Build roto al mover los paneles.** Causa: `PatientDashboard.jsx` y `PsychologistDashboard.jsx` seguían importando `./features/auth/AuthContext` desde `src/features/*`. Solución: cambiar la ruta a `../auth/AuthContext`; `npm run build` volvió a pasar.
- **Error de ESLint preexistente en `AuthContext.jsx:60` — RESUELTO.** Causa: la regla `react-refresh/only-export-components` marcaba el export de `useAuth` junto al componente `AuthProvider`; se reproducía con el archivo original de `main`. Solución: mover `useAuth` y el objeto `AuthContext` a `src/features/auth/useAuth.js`, dejar `AuthContext.jsx` con un único export de componente y actualizar los cinco imports consumidores. `npm run lint` termina sin errores.
- **Push desde la carpeta equivocada.** Causa: la terminal estaba abierta en la carpeta padre y no en la del sitio, así que se subió un commit casi vacío. Solución: repetir el proceso dentro de la carpeta correcta y hacer un push forzado una sola vez, porque el repo remoto solo tenía ese commit; luego eliminar el `.git` sobrante de la carpeta padre.