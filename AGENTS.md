# AGENTS.md — EquilibrIA
EquilibrIA es una plataforma híbrida (digital y presencial) de atención psicológica para pacientes y psicólogos en Colombia y Latinoamérica. Su objetivo es que la atención psicológica ética, accesible y continua llegue a cualquier lugar. Incluirá consultas por videollamada dentro del sitio y un asistente de IA supervisado por el profesional.

## Protocolo de memoria (OBLIGATORIO)
- ANTES de codificar o decidir algo: lee `MEMORY/context.md`, `MEMORY/decisions.md`, `MEMORY/progress.md` y `MEMORY/design.md`.
- DESPUÉS de cada cambio relevante: actualiza `MEMORY/progress.md` (qué hiciste, qué sigue).
- Cada decisión técnica o de diseño va a `MEMORY/decisions.md` con fecha, motivo y alternativas descartadas.
- Cada error encontrado va a la sección "Errores" de `progress.md`: error → causa → solución.
- Existe UNA sola carpeta MEMORY, en la raíz del proyecto (`MEMORY/`). Nunca crees otra.
- Para cualquier fecha, ejecuta primero `date +%F` y úsala. Nunca adivines ni inventes fechas.
- Si hay contradicción entre lo que te piden y MEMORY, avisa antes de actuar. En diseño manda `MEMORY/design.md`; en decisiones manda `MEMORY/decisions.md`.
- Los archivos de `MEMORY/` solo se amplían o se editan en la parte que la tarea indica. Nunca reescribas un archivo completo ni borres secciones existentes. Antes de cerrar una fase, corre `git --no-pager diff --stat -- MEMORY AGENTS.md` y confirma que no hay borrados que no formen parte de la tarea.

## Stack y estructura
- JavaScript con React 19, Vite 7 y react-router-dom 7. Lint con ESLint 9. No hay TypeScript.
- Base de datos: Supabase (ya existe, todavía no está conectada al sitio).
- `src/`: código del sitio, organizado en `src/app/` (`App.jsx` y `App.css`), `src/features/` (una carpeta por función: `auth`, `landing`, `patient`, `psychologist`) y `src/shared/assets/`. `main.jsx` e `index.css` permanecen en la raíz de `src/` como punto de entrada y estilos globales.
- `src/shared/assets/logo.jpeg`: logo de EquilibrIA; úsalo solo sobre superficies blancas o muy claras y no lo modifiques.
- `src/shared/assets/brand/`: logotipos de AutoDev. Para el crédito del pie usa `autodev/autodev-logo-mono.svg` sobre fondo oscuro, sin enlace y con `alt="AutoDev"`; no uses `autodev-app-icon.png` ni recrees los archivos.
- `MEMORY/`: memoria compartida del proyecto.
- Roles de usuario actuales: paciente y psicólogo. Se prevé un administrador (por confirmar).
- Videollamadas y asistente de IA: solicitados por el cliente del proyecto, sin tecnología elegida ni implementación todavía.
- Estructura aplicada (ver `MEMORY/decisions.md`):
  - `src/app/`: rutas y proveedores globales (`App.jsx` y `App.css`).
  - `src/features/auth/`: `AuthContext.jsx`, `LoginPage.jsx`, `RegisterPage.jsx` y `ProtectedRoute.jsx`.
  - `src/features/landing/`: `LandingPage.jsx` y `LandingPage.css`.
  - `src/features/patient/`: `PatientDashboard.jsx`.
  - `src/features/psychologist/`: `PsychologistDashboard.jsx`.
  - `src/shared/assets/`: `logo.jpeg`.
  - `supabase/`, `tests/` y `docs/`: carpetas creadas con `.gitkeep`, listas para migraciones y RLS, pruebas con datos ficticios y documentos de negocio (presentación, contratos).
- Carpetas previstas, aún no creadas: `src/features/admin/`, `src/features/video/` y `src/features/assistant/`; se crearán cuando empiece el desarrollo de cada función.

## Comandos
- Instalar dependencias: `npm install`
- Servidor de desarrollo: `npm run dev`
- Lint: `npm run lint`
- Compilar: `npm run build`
- Ver la compilación: `npm run preview`
- Pruebas: todavía no existen (el harness está pendiente, ver `MEMORY/progress.md`).

## Convenciones
- Comentarios, textos de interfaz y mensajes de commit en español de Colombia.
- Observado en el código actual (no es una decisión cerrada): componentes en PascalCase con extensión `.jsx` y un archivo de estilos por página. Sigue ese estilo y avisa si propones cambiarlo.
- Archivo de referencia de patrones: por definir. Hasta entonces, imita el estilo de los archivos existentes en `src/`.

## Reglas de dominio / trampas conocidas
- Es un proyecto de salud mental: los datos de pacientes son sensibles. Nunca uses datos reales en código, pruebas, capturas ni ejemplos; usa siempre datos ficticios.
- Los usuarios y contraseñas de prueba de `AuthContext.jsx` son un placeholder del prototipo. No deben llegar a producción ni usarse con datos reales.
- Las claves de Supabase viven solo en variables de entorno (`.env`), nunca en el código. La clave de servicio (service role) jamás se usa del lado del navegador.
- El `.gitignore` excluye `.env` y `.env.*`, con excepción de `.env.example`, además de los archivos locales de la CLI de Supabase; nunca subas valores reales.
- Colombia tiene normativa de protección de datos personales (por ejemplo la Ley 1581 de 2012) que aplica a datos de salud. Ante cualquier flujo que guarde información de pacientes, avisa para validarlo con asesoría legal.
- Cliente del proyecto es quien encarga la plataforma; paciente es quien recibe la atención. No los confundas.
- El asistente de IA siempre actúa bajo supervisión del profesional: las preguntas previas a la consulta las crea y monitorea el profesional, y este puede revisar lo que la IA envía y recibe. La IA no diagnostica, no da tratamiento ni reemplaza al psicólogo.
- Si un paciente expresa riesgo para sí mismo o para otros en cualquier mensaje, el profesional debe enterarse de inmediato. Cómo se hace esto se define con el profesional antes de implementarlo.
- Las videollamadas y las conversaciones con la IA son datos sensibles: requieren consentimiento informado del paciente y no se graban ni se guardan sin una decisión registrada en `MEMORY/decisions.md`.
- Los mensajes de los pacientes a la IA llegan al panel del administrador o del profesional (por confirmar) y nunca se muestran a terceros.
- La presentación del proyecto habla de cifrado, trazabilidad clínica e interoperabilidad con EPS: son metas del producto, no están implementadas.
- La seguridad real vive en la base de datos: toda tabla con datos de pacientes debe tener Row Level Security activa. Las rutas protegidas del navegador son solo experiencia de usuario.
- El rol del usuario se guarda en una tabla o en `app_metadata`, nunca en `user_metadata`, porque el usuario puede editarlo.
- Las llamadas a la IA y la creación de salas de videollamada se hacen desde el servidor (funciones de Supabase), nunca desde el navegador.

## Forma de trabajar
- Planifica antes de tocar código cuando el cambio afecte más de un archivo o la estructura; explica el plan en pocas líneas.
- Cambios pequeños y fáciles de revisar: una tarea por vez, un commit por tarea.
- Al terminar explica qué cambiaste, qué archivos tocaste y qué sigue.
- Roles: Leon es el dueño del proyecto. El asistente de organización (Claude) decide solo sobre ficheros y harnesses (estructura de carpetas, pruebas, flujo de trabajo) y no escribe código ni decide sobre él. El agente de desarrollo implementa siguiendo los prompts y las decisiones registradas.

## Límites
- ✅ Siempre: leer `MEMORY/` antes de actuar, usar datos ficticios, actualizar `progress.md`, ejecutar `npm run lint` y `npm run build` antes de dar algo por terminado.
- ⚠️ Pregunta antes: dependencias nuevas, archivos o carpetas nuevos, mover o renombrar archivos, cambios en las tablas o el formato de datos de Supabase, cambios en rutas o roles, cualquier flujo que guarde datos de pacientes, y cualquier función de videollamada o de IA que procese datos de pacientes.
- 🚫 Nunca: subir claves, tokens, contraseñas o archivos `.env`; usar datos reales de pacientes; usar la clave de servicio de Supabase en el navegador; enviar datos de pacientes a servicios externos de IA o video sin una decisión registrada; crear una segunda carpeta `MEMORY`; borrar archivos de `MEMORY/`; hacer `git push --force` ni tocar la carpeta `.git`; escribir archivos con redirecciones de PowerShell (`>`, `Out-File`, `Set-Content`) o con herramientas que no garanticen UTF-8 sin BOM; verifica la codificación de cada archivo que modifiques.

## Verificación
- Corre `npm run lint` y `npm run build` sin errores.
- Antes de cerrar una tarea, corre `git grep -nE "[A-Za-zñ]\?[a-zñ]" -- src MEMORY AGENTS.md` y confirma que no devuelve nada (acentos perdidos).
- Abre `npm run dev` y recorre a mano lo que tocaste: inicio, login, registro y el panel del rol afectado.
- No existen pruebas automáticas todavía; cuando se cree el harness, correrlo también será obligatorio.
- Registra el resultado en `MEMORY/progress.md`.


