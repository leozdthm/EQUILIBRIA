# Progreso del proyecto

Última actualización: 2026-11-27

## Hecho
- Repositorio creado en GitHub y sitio base subido a `main`.
- `AGENTS.md` y `MEMORY/` creados con la plantilla del proyecto (incluye `design.md`).
- Reorganización aplicada en la rama `refactor/estructura-carpetas`: `src/app/`, `src/features/{auth,landing,patient,psychologist}` y `src/shared/assets/`; `main.jsx` e `index.css` siguen en la raíz de `src/`.
- Creadas `supabase/`, `tests/` y `docs/` con `.gitkeep`.
- Actualizados `AGENTS.md`, `MEMORY/decisions.md` y la ruta del logo en `MEMORY/design.md`.
- Fase 2 del rediseño visual en `feature/rediseno-visual`: tokens CSS, fuentes autoalojadas, `lucide-react` y componentes compartidos en `src/shared/components/`. Continúan las fases 3, 4 y 5.
- Fase 3 del rediseño visual: inicio rehecho con las secciones de `MEMORY/context.md`, aviso fijo de crisis, hueco pendiente para imágenes y contenido inventado eliminado.

## En curso
- Revisar y ajustar los ficheros de contexto.
- Registrar las funcionalidades nuevas (videollamadas y asistente de IA) y aclarar los puntos por confirmar.
- Revisión del usuario sobre el inicio rediseñado antes de continuar con las fases 4 y 5.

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
- Conocido: el registro no redirige tras enviar el formulario (comportamiento del prototipo). No se corrige; se reemplaza al conectar Supabase Auth.git checkout main

## Por verificar
- Que el `.git` sobrante de la carpeta padre en el equipo de Leon ya fue eliminado.

## Verificación de la Fase 3 del rediseño (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2202 módulos transformados, `✓ built in 14.03s`). `HeroVisual` sale en un chunk propio de 2,48 kB (0,93 kB gzip).
- `npm run dev` + Chrome headless a 390 × 844 y 1440 × 900: sin desplazamiento horizontal, logo cargado, cabecera `sticky`, aviso de crisis `fixed` con “por confirmar con el cliente”, seis tarjetas de servicios/alianzas, tres pasos y hueco “Pendiente” para imágenes. Sin errores en consola.
- No aparecieron en el texto las cifras, testimonios, credenciales, nombre de la psicóloga ni “911” del prototipo anterior.
- Con `prefers-reduced-motion: reduce`, no se monta el visual 3D: queda la alternativa estática y `scroll-behavior: auto`.

## Verificación de la Fase 2 del rediseño (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (55 módulos transformados, `✓ built in 1.91s`).
- `npm install` añadió `@fontsource-variable/manrope`, `@fontsource-variable/inter` y `lucide-react`; informó avisos de auditoría previos, sin ejecutar `npm audit fix` por estar fuera de alcance.
- Las fuentes latinas descargadas por el navegador son Manrope Variable (~24,84 kB) e Inter Variable (~48,26 kB) autoalojadas; los demás subconjuntos se emiten pero no se cargan para texto en español.

## Verificación del refactor (2026-11-27)
- `npm run build`: correcto al final de cada grupo (51 módulos transformados, logo incluido).
- `npm run lint`: 1 error preexistente sin cambios (`react-refresh/only-export-components` en `AuthContext.jsx:60`); no aparecieron errores nuevos.
- `npm run dev` recorrido en Chrome headless: inicio y login cargan con el logo; login como `paciente@equilibria.com` abre `/dashboard-paciente` y login como `luisa@equilibria.com` abre `/dashboard-psicologa`; `/register` muestra el formulario y lo envía, pero no redirige por la lógica previa del prototipo (`register` llama a `login` con `users` aún no actualizado); `/dashboard-paciente` sin sesión redirige a `/login`. Sin errores en consola.

## Errores
- **Fallo transitorio del script headless de verificación del inicio.** Causa: una evaluación de `Runtime.evaluate` se ejecutó antes de que el documento estuviera listo y solo devolvía `Uncaught`, sin detalle. Solución: mostrar `exceptionDetails.exception.description`, esperar la navegación y repetir las mediciones; la verificación final quedó sin errores en consola.
- **Errores de lint al crear los componentes compartidos.** Causa: los alias de JSX (`as: Component` en `Button`/`Card` y `as: Heading` en `SectionHeading`) no se contabilizan como uso para `no-unused-vars`, y `HeroVisual` llamaba a `setIsActive` de forma síncrona dentro de un efecto (`react-hooks/set-state-in-effect`). Solución: construir los elementos con `createElement` y derivar `active` del estado inicial y de `matchMedia`, dejando los `setState` solo en callbacks del `IntersectionObserver` y del cambio de preferencia de movimiento. `npm run lint` terminó sin errores.
- **Build roto al mover los paneles.** Causa: `PatientDashboard.jsx` y `PsychologistDashboard.jsx` seguían importando `./features/auth/AuthContext` desde `src/features/*`. Solución: cambiar la ruta a `../auth/AuthContext`; `npm run build` volvió a pasar.
- **Error de ESLint preexistente en `AuthContext.jsx:60`.** Causa: la regla `react-refresh/only-export-components` marca el export de `useAuth` junto al componente; se reproduce con el archivo original de `main`. Solución: pendiente, fuera de alcance de este refactor (requiere separar el hook o cambiar la configuración de ESLint).
- **Push desde la carpeta equivocada.** Causa: la terminal estaba abierta en la carpeta padre y no en la del sitio, así que se subió un commit casi vacío. Solución: repetir el proceso dentro de la carpeta correcta y hacer un push forzado una sola vez, porque el repo remoto solo tenía ese commit; luego eliminar el `.git` sobrante de la carpeta padre.