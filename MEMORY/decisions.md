# Registro de decisiones

Formato: fecha, decisión, motivo y alternativas descartadas. Las más recientes van arriba. No borrar decisiones antiguas: si una cambia, agregar una nueva que la reemplace.

## 2026-11-27
- **2026-11-27 — Fase 3 del rediseño visual (inicio):** `LandingPage.jsx` y `LandingPage.css` se rehicieron con `SiteHeader`, `SectionHeading`, `Card`, `Button`, `Badge`, `SiteFooter` e `Icon`. Se eliminaron las cifras (`+8`, `+500`, `4.9/5`, `24h`), los testimonios, la cédula, la certificación, el nombre de la psicóloga y el “911” del pie. El inicio queda con propuesta de valor, servicios, cómo funciona, alianzas con empresas/EPS/colegios, confidencialidad como compromiso y pie de página; el aviso “Si estás en crisis” es fijo y usa “por confirmar con el cliente”. Motivo: cumplir `MEMORY/context.md` y `MEMORY/design.md` sin afirmar cifras, credenciales ni medidas implementadas. Alternativas descartadas: conservar el contenido anterior del prototipo, inventar datos de contacto, usar imágenes externas, poner el aviso de crisis solo en el pie y cargar WebGL desde el inicio. El `HeroVisual` se monta con `React.lazy` cuando entra en viewport, tiene alternativa estática y no se activa con `prefers-reduced-motion`; se dejó un hueco marcado como “Pendiente” para capturas reales de la app y el sitio.
- **2026-11-27 — Fase 2 del rediseño visual (base):** se crearon los tokens CSS en `src/index.css`, se autoalojaron Manrope Variable e Inter Variable con `@fontsource-variable`, se instaló `lucide-react` como set único de iconos y se añadieron los componentes presentacionales `Button`, `Card`, `Field`, `Badge`, `SectionHeading`, `SiteHeader`, `SiteFooter`, `Icon` y `HeroVisual` en `src/shared/components/`, con `components.css` común. `HeroVisual` usa CSS 3D, carga diferida con `IntersectionObserver`, alternativa estática y respeta `prefers-reduced-motion`. Motivo: dar una base coherente, mobile-first y accesible antes de rediseñar cada pantalla, sin añadir librerías de UI ni frameworks CSS. Alternativas descartadas: `three` + `@react-three/fiber` por su peso en celulares de gama media; sprite SVG propio por costo de mantenimiento; fuentes del sistema por pérdida de identidad; un archivo CSS por componente por fragmentación innecesaria; quitar los alias temporales de variables antiguas porque dejaría los paneles sin estilo hasta las fases 4 y 5.
- **2026-11-27 — Separar `useAuth` en `src/features/auth/useAuth.js`:** el hook y el objeto `AuthContext` se movieron juntos; `AuthContext.jsx` conserva solo `AuthProvider` y cinco consumidores importan el hook desde el nuevo archivo. Motivo: `react-refresh/only-export-components` fallaba porque `AuthContext.jsx` exportaba un hook junto al componente, y exportar el contexto desde el `.jsx` habría provocado el mismo error. Alternativas descartadas: modificar `eslint.config.js` o silenciar la regla con comentarios; renombrar `AuthContext.jsx`; dejar el error pendiente; duplicar el contexto; cambiar la lógica de autenticación.
- **2026-11-27 — Estructura de carpetas aplicada:** `src/app/` contiene `App.jsx` y `App.css`; `src/features/` queda con `auth`, `landing`, `patient` y `psychologist`; `src/shared/assets/` contiene el logo; `main.jsx` e `index.css` siguen en la raíz de `src/`. Se crean `supabase/`, `tests/` y `docs/` con `.gitkeep`. Motivo: separar el sitio por funciones sin cambiar el comportamiento, dejando espacio para backend, pruebas y documentación. Alternativas descartadas: mantener `src/` plano; agrupar por tipo (`components/`, `pages/`) en vez de por función; crear ya `admin`, `video` y `assistant` sin desarrollo; usar alias de imports o mover archivos sin `git mv`; borrar los sobrantes de la plantilla (`react.svg`, `vite.svg`).
- **Funcionalidades nuevas registradas:** videollamadas dentro del sitio y asistente de IA supervisado por el profesional (resúmenes, agenda, preguntas antes y después de la consulta). Motivo: lo pide el cliente del proyecto. Alternativas descartadas: no registradas.
- **La IA siempre bajo supervisión del profesional:** las preguntas previas las crea y monitorea el profesional, y la IA no diagnostica ni reemplaza al psicólogo. Motivo: es atención de salud mental y el cliente lo pidió así. Alternativas descartadas: una IA que actúe sola.
- **AGENTS.md y MEMORY:** el `AGENTS.md` sigue la plantilla propia del proyecto y `MEMORY/` incluye cuatro archivos: `context.md`, `decisions.md`, `progress.md` y `design.md`. Motivo: que cualquier agente tenga contexto, decisiones, progreso y diseño antes de actuar. Alternativas descartadas: un `AGENTS.md` libre sin plantilla y sin `design.md`.
- **Orden de trabajo:** primero los ficheros de contexto, luego los prompts para el agente del rediseño y después el backend (login, etc.). Motivo: que el agente tenga contexto antes de tocar el sitio. Alternativas descartadas: no registradas.
- **Rol del asistente de organización:** decide solo sobre ficheros y harnesses; no escribe código ni decide sobre él. Motivo: separar responsabilidades. Alternativas descartadas: no registradas.
- **Base de datos:** se usa la base de datos de Supabase que ya existe. Motivo: ya está creada. Alternativas descartadas: no registradas.
- **Repositorio:** GitHub, rama principal `main`, con el sitio base como punto de partida. Motivo: tener control de versiones y un punto de partida seguro. Alternativas descartadas: no registradas.
- **Datos de prueba:** nunca se usan datos reales de pacientes en el repo ni en pruebas. Motivo: son datos sensibles de salud mental. Alternativas descartadas: ninguna.

## Pendientes por decidir
- Crear `src/features/admin/`, `src/features/video/` y `src/features/assistant/` cuando empiece el desarrollo de esas funciones.
- Herramienta y carpeta para las pruebas (harness).
- Dónde se despliega el sitio.
- Cómo se maneja la autenticación con Supabase y los roles (paciente, psicólogo).
- Paleta, tipografía y sistema de diseño (ver `design.md`).
- Tecnología para las videollamadas y si se graban o no.
- Qué servicio o modelo de IA se usa y qué datos puede recibir.
- Cómo el profesional crea, revisa y monitorea lo que hace la IA.
- Qué pasa cuando un paciente expresa riesgo para sí mismo o para otros (aviso inmediato al profesional, a definir con él).
- Consentimiento informado del paciente para videollamadas y para el uso de la IA.
- Si existe un rol de administrador y a qué panel llegan los mensajes de los pacientes a la IA.
- Migrar a TypeScript antes de que el proyecto crezca (recomendado por el asistente de organización).
- Capa de servidor con funciones de Supabase para la IA y las videollamadas.
- Versionar el esquema de Supabase en `supabase/migrations`.
- Tres entornos separados (desarrollo, pruebas, producción) con proyectos de Supabase distintos.
- Si el profesional aprueba antes o revisa después las acciones de la IA.
- Región de los datos y transferencia a proveedores de IA y video (validar con asesoría legal).