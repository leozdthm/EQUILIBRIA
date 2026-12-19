# Progreso del proyecto

Última actualización: 2026-11-29

## Hecho
- Repositorio creado en GitHub y sitio base subido a `main`.
- `AGENTS.md` y `MEMORY/` creados con la plantilla del proyecto (incluye `design.md`).
- Reorganización aplicada en la rama `refactor/estructura-carpetas`: `src/app/`, `src/features/{auth,landing,patient,psychologist}` y `src/shared/assets/`; `main.jsx` e `index.css` siguen en la raíz de `src/`.
- Creadas `supabase/`, `tests/` y `docs/` con `.gitkeep`.
- Actualizados `AGENTS.md`, `MEMORY/decisions.md` y la ruta del logo en `MEMORY/design.md`.
- Corregido el error de lint en la rama `fix/lint-useauth`: `useAuth` y `AuthContext` viven ahora en `src/features/auth/useAuth.js`.
- Fase 2 del rediseño visual en `feature/rediseno-visual`: tokens CSS, fuentes autoalojadas, `lucide-react` y componentes compartidos en `src/shared/components/`. Continúan las fases 3, 4 y 5.
- Fase 3 del rediseño visual: inicio rehecho con las secciones de `MEMORY/context.md`, aviso fijo de crisis, hueco pendiente para imágenes y contenido inventado eliminado. Aprobada por el usuario.
- Fase 3b del rediseño visual: cabecera fija con accesos siempre visibles, menú móvil accesible, resaltado de sección activa, “Saltar al contenido”, “Volver arriba” y pie con columnas, placeholders y crédito a AutoDev.
- `MEMORY/design.md` se corrigió el 2026-11-28: se restauró desde `main` y se amplió con la sección final “Tokens de diseño (nombres)”; los valores y el motivo de los cambios siguen en `MEMORY/decisions.md`.
- `AGENTS.md` documenta el uso de `src/shared/assets/brand/`.
- Fase 4 del rediseño visual: login y registro rediseñados con componentes compartidos, estilos bajo `.auth-page`, datos ficticios marcados y espacios “Próximamente” para video/IA. Aprobada por el usuario; colores de estado confirmados.
- Fase 5 del rediseño visual: paneles de paciente y psicóloga rediseñados con `Card`, `Field`, `Button`, `Badge` e `Icon`, estilos bajo `.dashboard-page`, datos anonimados y marcados como ficticios, y accesos de video deshabilitados con “Próximamente”.
- Limpieza final: alias de compatibilidad y CSS sin uso eliminados en un commit aparte; `App.css` queda solo con `#root` y `design.md` actualiza únicamente su sección de tokens.
- Ajustes visuales posteriores a la revisión en `fix/ajustes-visuales` desde `main`: insignias de la barra lateral sin corte, CTA con `aria-disabled` y contraste AA, saludos con nombres de ejemplo y correo oculto a 390 px. Registrada la decisión Manrope frente a Montserrat.
- Higiene del repositorio en `chore/higiene-repo`: `.gitignore` ampliado para excluir `.env`, `.env.*` (con `.env.example` permitido), archivos locales, `Thumbs.db`, registros rotados y rutas locales de la CLI de Supabase; `.env.example` creado sin valores.
- `README.md` propio en español en lugar del de la plantilla de Vite: estado de prototipo con datos ficticios, comandos, estructura real, enlaces a `AGENTS.md` y `MEMORY/`, nota de seguridad y crédito a AutoDev.
- Fase 2 del rediseño 3D en `feature/rediseno-3d`: componente reutilizable `AmbientDepth` en `src/shared/visuals/` con capas SVG y CSS 3D, cargado de forma diferida en el login; deriva autónoma en móvil, seguimiento solo de ratón y pausa con `IntersectionObserver`, Page Visibility, `prefers-reduced-motion` y `Save-Data`. `MEMORY/design.md` ampliado con una sola línea.
- Corrección de legibilidad previa a la Fase 3: el visual del login pasa de superposición a franja inferior sin texto; `AmbientDepth` queda con la regla de no colocar brillo, líneas ni nodos detrás de texto o datos. Contraste mínimo medido: 11,08:1 en cuatro fases a 1440 y 390 px.
- Fase 3 del rediseño 3D en `feature/rediseno-3d`: variantes `patient` y `psychologist` de `AmbientDepth` en franjas propias sin texto; profundidad sutil de tarjetas con hover CSS desactivable con movimiento reducido. Sin archivos nuevos, sin cambios de textos ni de datos y sin tocar el inicio.

## En curso
- Revisar y ajustar los ficheros de contexto.
- Registrar las funcionalidades nuevas (videollamadas y asistente de IA) y aclarar los puntos por confirmar.
- Pendientes globales: imágenes reales, línea de emergencia, logo oficial y credenciales de prueba visibles en login.

## Pendiente (en orden)
- Completadas en fases anteriores: “Preparar los prompts para el agente del rediseño del sitio (incluye las pantallas nuevas)”, “Completar `MEMORY/design.md` (paleta, tipografía, componentes)” y “Rediseñar el sitio (el diseño actual es genérico y simple)”.
1. Limpieza de alias de compatibilidad y CSS sin uso (commit aparte) y reporte final.
2. Backend: login, registro y roles conectados a Supabase.
3. Definir el diseño técnico de las videollamadas.
4. Definir el diseño técnico del asistente de IA y cómo lo monitorea el profesional.
5. Limpiar `src/assets/react.svg` (sobrante de la plantilla de Vite; no se borró en este refactor).
6. Crear el harness de pruebas: pruebas unitarias, pruebas de punta a punta de los flujos principales, pruebas que verifiquen que un paciente no puede leer datos de otro, y revisión automática (lint, build y pruebas) en cada push.
7. Definir el despliegue.
- Conocido: el registro no redirige tras enviar el formulario (comportamiento del prototipo). No se corrige; se reemplaza al conectar Supabase Auth.

## Por verificar
- Que el `.git` sobrante de la carpeta padre en el equipo de Leon ya fue eliminado.
- `src/shared/assets/brand/autodev/autodev-logo-mono.svg` cambió durante la Fase 3b fuera de este trabajo y quedó sin incluir en los commits; el usuario confirmó que lo resolvió y que no debe modificarse desde aquí.

## Verificación de la Fase 3 del rediseño 3D (2026-11-29)
- `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 módulos. JS principal 291,44 kB (90,51 kB gzip), CSS principal 41,49 kB (10,03 kB gzip), chunks de `AmbientDepth` 3,66 kB / 1,32 kB gzip (JS) y 2,58 kB / 0,87 kB gzip (CSS). `HeroVisual` sigue en 2,48 kB / 0,93 kB gzip.
- Recorrido headless con login ficticio en `/dashboard-paciente` y `/dashboard-psicologa`, a 1440 × 900 y 390 × 844: `scrollWidth` = ancho del viewport en los cuatro casos, ningún texto de la tarjeta o del aviso intersecta la franja del visual, y el slot y el visual cargado coinciden salvo el borde de 1 px del slot.
- Contraste medido sobre píxeles reales en tres fases de la animación (0, 6 y 12 s de 18 s), a 1440 y 390 px y en ambos paneles: mínimo 5,34:1, por encima de AA. El color de cada texto se comparó con el fondo real de su elemento contenedor.
- El visual queda `aria-hidden="true"` y sin elementos enfocables en los cuatro casos; el foco visible lo mantiene la regla global `:focus-visible` (contorno de 3 px).
- Con `prefers-reduced-motion: reduce` el visual queda sin `is-active` y con `animation-play-state: paused`. Al desplazar la franja fuera de pantalla a 390 × 300 también queda pausado. Page Visibility y `Save-Data` siguen cubiertos por el mismo componente.

## Verificación de la corrección de contraste (2026-11-29)
- `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 módulos: JS principal 290,62 kB (90,42 kB gzip), CSS principal 40,84 kB (9,93 kB gzip), chunks de `AmbientDepth` 3,66 kB / 1,32 kB gzip (JS) y 2,58 kB / 0,87 kB gzip (CSS).
- Capturas headless en 1440 × 900 y 390 × 844 en cuatro fases de la animación de 18 s: 0, 4,5, 9 y 13,5 s. Se congeló cada fase con `animation-delay` negativo y `animation-play-state: paused` para medir el peor instante.
- Se comparó el color calculado de `h2`, el párrafo y los elementos de la lista contra píxeles reales del fondo en los márgenes del panel. Todas las muestras dieron `rgb(14, 36, 50)`; el contraste mínimo fue 11,08:1 en ambos anchos. El blanco del `h2` queda por encima de ese valor.
- Sin cambios de textos ni de tamaños de letra; el slot y el fallback siguen ocupando exactamente la misma franja inferior.

## Verificación de la Fase 2 del rediseño 3D (2026-11-29)
- Antes: `npm run build` con 2204 módulos; JS principal 290,08 kB (90,22 kB gzip), CSS principal 40,31 kB (9,80 kB gzip) y chunk de `HeroVisual` 2,48 kB (0,93 kB gzip).
- Después: `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 módulos. JS principal 290,59 kB (90,41 kB gzip), CSS principal 40,80 kB (9,92 kB gzip); chunks nuevos de `AmbientDepth`: JS 3,66 kB (1,32 kB gzip) y CSS 2,58 kB (0,87 kB gzip). `HeroVisual` queda igual. Incremento total al abrir el login: ~2,50 kB gzip.
- Chrome headless con emulación 390 × 844: `scrollWidth` = 390, sin elementos fuera del viewport. Panel, slot y visual miden 350 × 529,63 px desde el mismo origen: el fallback y el visual cargado ocupan el mismo espacio. Encabezados del panel y del formulario intactos, sin marcador de espera residual.
- Movimiento: con `prefers-reduced-motion: reduce`, `is-active` = false y `animation-play-state: paused`. Al sacar el visual de pantalla con un viewport de 390 × 300, también queda inactivo y pausado. Page Visibility está cubierto por `visibilitychange`; no se pudo forzar en headless.
- Sin dependencias nuevas; el inicio, las rutas, los textos y la autenticación no se tocaron.

## Verificación de la higiene del repositorio (2026-11-29)
- `git ls-files` sin coincidencias con `.env`, `.env.*`, `*.local`, `Thumbs.db`, `.DS_Store`, `*.log.*` ni rutas locales de Supabase: no hay archivos rastreados que deban retirarse.
- Se creó un `.env` vacío temporal: no apareció en `git status --short` y `git check-ignore -v .env` devolvió `.gitignore:17:.env`. Se borró después; `.env.example` sigue sin ignorarse y aparece como archivo nuevo.
- `npm run lint`: sin errores ni advertencias. `npm run build`: correcto (2204 módulos transformados); JS principal 290,08 kB (90,22 kB gzip) y CSS 40,31 kB (9,80 kB gzip). Sin cambios de código, diseño ni dependencias.

## Verificación de los ajustes visuales (2026-11-29)
- `npm run lint`: sin errores ni advertencias. `npm run build`: correcto (2204 módulos transformados); JS principal 290,08 kB (90,22 kB gzip) y CSS 40,31 kB (9,80 kB gzip).
- Chrome headless a 1440 × 900: la barra lateral de la psicóloga pasó de 288 px de contenido a 259/259 px (sin desbordamiento horizontal); la insignia “Solicitudes 2” y “Próximamente” terminan a 222 px, dentro del borde de 260 px. Tamaños de letra intactos: 14 px en la etiqueta y 12 px en la insignia.
- Chrome headless a 390 × 844: en ambos paneles, en todas las pestañas y en el modal de historial no hay elementos fuera del viewport, ni texto con `scrollWidth > clientWidth` bajo `overflow: hidden`/elipsis; `document.scrollWidth` = 390 en cada caso. Antes del ajuste, el correo de la psicóloga se elipsaba (142 px en 113 px).
- Los dos CTA informan `aria-disabled="true"`, `opacity: 1` y contraste 6,06:1 (color `#52616b` sobre `#f7f9fb`), por encima del mínimo AA de 4,5:1. Los encabezados muestran “Bienvenida, Especialista de ejemplo” y “Bienvenido, Paciente de ejemplo”.

## Verificación de la limpieza final (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 módulos transformados). JS principal 290,08 kB (90,22 kB gzip); CSS 39,83 kB (9,74 kB gzip), frente a 51,51 kB (11,93 kB gzip) antes de la limpieza.
- `npm run dev` + Chrome headless: recorrido de inicio, login, registro, panel del paciente y panel de la psicóloga sin desplazamiento horizontal, sin errores en consola y con las mismas interacciones de la Fase 5. `--primary-purple` ya no existe en `:root`; las etiquetas “Próximamente” y el aviso “Datos ficticios” siguen presentes.
- Los íconos siguen viniendo solo de `lucide-react` a través de `Icon.jsx`; no se añadió ninguna dependencia ni fuente de iconos.

## Verificación de la Fase 5 del rediseño (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 módulos transformados). JS principal 290,08 kB (90,22 kB gzip); CSS 51,51 kB (11,93 kB gzip).
- `npm run dev` + Chrome headless a 390 × 844 y 1440 × 900: sin desplazamiento horizontal en los paneles; en escritorio el panel lateral queda fijo en 260 px, el botón de menú se oculta y las tarjetas pasan a cuatro columnas. Sin errores en consola.
- Panel del paciente: resumen con cuatro métricas y tres accesos rápidos, CTA deshabilitado, aviso “Datos ficticios”; solicitud envía el texto, muestra la alerta original y limpia el campo; el historial pasa de 5 a 6 registros con el nuevo estado “Solicitada”; la sala virtual muestra “Próximamente” y botón deshabilitado.
- Panel de la psicóloga: métricas 3 / 3 / 2 / 60, solicitudes con nombres anonimados, aceptar reduce la lista a 1 y actualiza la insignia, modales de historial y contacto abren y cierran, y las tres tarjetas del consultorio virtual están deshabilitadas. Se cerró sesión y se entró de nuevo con el otro rol sin incidencias.
- Los textos del panel ya no contienen nombres de personas del prototipo, “911”, créditos inventados ni salas/grabaciones simuladas. El inicio sigue cargando con su aviso de crisis.

## Verificación de la Fase 4 del rediseño (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 módulos transformados, `✓ built in 4.50s`).
- `npm run dev` + Chrome headless a 390 × 844 y 1440 × 900: sin desplazamiento horizontal; en escritorio el panel y la tarjeta se muestran en dos columnas (464 px y 568 px). Fondo del panel navy, tarjeta blanca, campos con radio de 14 px y botón principal acero. Etiquetas de `Field` asociadas a sus campos. Sin errores en consola.
- Login: credenciales incorrectas mantienen `/login` y muestran “Email o contraseña incorrectos.” con `role="alert"`; `paciente@equilibria.com` / `123` sigue abriendo `/dashboard-paciente`.
- Registro: rol paciente marcado por defecto, selección de psicóloga funcional, correo repetido muestra “El correo electrónico ya está en uso.” sin cambiar de ruta.
- En ambas pantallas: aviso “Datos de ejemplo” y dos etiquetas “Próximamente” para videollamadas y asistente de IA, sin controles asociados.

## Verificación de la Fase 3b del rediseño (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2203 módulos transformados, `✓ built in 5.09s`). `HeroVisual` sigue en un chunk propio de 2,48 kB (0,93 kB gzip).
- `npm run dev` + Chrome headless a 390 × 844, 320 × 700 y 1440 × 900: sin desplazamiento horizontal; cabecera `fixed` en `top: 0`; botones “Ingresar” y “Crear cuenta” visibles con un solo principal; sin solapes entre marca, botones y menú; “Volver arriba” queda por encima del aviso de crisis en móvil. Sin errores en consola.
- Menú móvil: `aria-expanded` pasa de `false` a `true`, Escape lo cierra y devuelve el foco al botón, y elegir un enlace lo cierra y enfoca `#servicios`.
- Orden de foco comprobado: “Saltar al contenido” → marca → enlaces de navegación → accesos → botón del menú. El enlace de salto aparece al enfocarse y lleva el foco a `main#contenido`.
- `IntersectionObserver` resalta las cuatro secciones con `aria-current="location"` al desplazarse; los enlaces del pie llevan al mismo destino y enfocan la sección. El ancla queda a 80 px del borde superior (cabecera de 68 px + 12 px de margen).
- “Volver arriba” solo aparece después del desplazamiento, vuelve a `scrollY: 0` y enfoca `#inicio`.
- Con `prefers-reduced-motion: reduce`: `scroll-behavior: auto`, sin visual 3D activo y navegación inmediata con foco en la sección.
- Pie: línea legal exacta “© 2026 EquilibrIA”, crédito “Desarrollado por AutoDev” con imagen monocromática sin enlace y `alt="AutoDev"`, logo de EquilibrIA sobre chip blanco, contacto y legales como “Próximamente” o “por confirmar con el cliente”. No se usa `autodev-app-icon.png`.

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

## Verificación del fix de lint (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (52 módulos transformados).
- `npm run dev` recorrido en Chrome headless: `/dashboard-paciente` sin sesión redirige a `/login`; login como `paciente@equilibria.com` abre el panel del paciente; login como `luisa@equilibria.com` abre el panel de la psicóloga. Logos cargados y sin errores en consola.

## Errores
- **Error de lint `no-extra-boolean-cast` en el hook auxiliar de inclinación descartado.** Causa: `Boolean(connection?.saveData)` era redundante dentro de `setEnabled`. Solución: eliminar el hook completo; la profundidad de las tarjetas se resolvió con hover CSS en `index.css`, sin archivos nuevos, y `npm run lint` volvió a quedar limpio.
- **Insignias de la barra lateral cortadas y correo elipsado en móvil.** Causa: los elementos de `.dashboard-page__nav-item` tenían `min-width: auto` dentro de una rejilla y alcanzaban 266 px en una barra de 260 px, y en 390 px el correo completo competía por espacio con el menú y el título. Solución: `min-width: 0` con `flex-wrap: wrap` en los elementos del menú, `white-space: nowrap` en la insignia y ocultar `.dashboard-page__user-email` hasta 480 px; se volvió a medir a 1440 × 900 y 390 × 844 sin recortes.
- **Estilos de los paneles sobrescritos por `components.css` en escritorio.** Causa: `main.jsx` importa `index.css` antes que `components.css`, y reglas como `.ui-button` y `.ui-card` tenían la misma especificidad que las nuevas clases de panel, por lo que el botón de menú seguía visible y las tarjetas conservaban su sombra. Solución: prefijar las reglas afectadas con `.dashboard-page` para subir la especificidad y fijar `width: 260px` al panel lateral en escritorio; se verificó de nuevo a 390 × 844 y 1440 × 900.
- **Mediciones prematuras en el recorrido headless.** Causa: el panel lateral todavía estaba terminando su transición de 320 ms al medirlo después de cambiar el viewport, y el script interpolaba funciones flecha sin paréntesis. Solución: esperar 700 ms tras el cambio de tamaño y envolver las funciones inyectadas entre paréntesis o asignarlas a una constante antes de usarlas.
- **Reescritura completa de `MEMORY/design.md` en la Fase 3b.** Causa: interpreté “registra solo los nombres de los tokens” como un reemplazo del archivo y lo sobrescribí entero, borrando la frase de autoridad, Identidad, Principios, la paleta con valores hex, Movimiento y 3D, Componentes y pantallas, Accesibilidad y Reglas. Solución: restaurar el archivo desde `main` con `git checkout main -- MEMORY/design.md`, conservar todo el contenido aprobado, cambiar solo la frase de Estado y agregar al final “Tokens de diseño (nombres)” con los alias marcados como temporales hasta Fase 5; se añadió la regla de no reescritura a `AGENTS.md` y se revisó el diff de `MEMORY` y `AGENTS.md` antes de cerrar.
- **Cabecera recortada a 320 px de ancho.** Causa: el ancho de la marca, los dos botones y el botón del menú superaba el viewport, y `overflow-x: hidden` lo ocultaba en vez de evitarlo. Solución: media query `max-width: 400px` con menos espaciado y botones compactos; el botón del menú quedó en `x = 308 px` dentro de los 320 px.
- **El enlace “Saltar al contenido” parecía no verse al enfocarse en la verificación headless.** Causa: Chrome sin foco de ventana actualiza `document.activeElement` pero no aplica `:focus`, así que la regla CSS no se activaba en el script. Solución: activar `Emulation.setFocusEmulationEnabled`; con foco real el enlace pasa a `top: 8px` y no hay cambio de código necesario.
- **Fallo transitorio del script headless de verificación del inicio.** Causa: una evaluación de `Runtime.evaluate` se ejecutó antes de que el documento estuviera listo y solo devolvía `Uncaught`, sin detalle. Solución: mostrar `exceptionDetails.exception.description`, esperar la navegación y repetir las mediciones; la verificación final quedó sin errores en consola.
- **Errores de lint al crear los componentes compartidos.** Causa: los alias de JSX (`as: Component` en `Button`/`Card` y `as: Heading` en `SectionHeading`) no se contabilizan como uso para `no-unused-vars`, y `HeroVisual` llamaba a `setIsActive` de forma síncrona dentro de un efecto (`react-hooks/set-state-in-effect`). Solución: construir los elementos con `createElement` y derivar `active` del estado inicial y de `matchMedia`, dejando los `setState` solo en callbacks del `IntersectionObserver` y del cambio de preferencia de movimiento. `npm run lint` terminó sin errores.
- **Build roto al mover los paneles.** Causa: `PatientDashboard.jsx` y `PsychologistDashboard.jsx` seguían importando `./features/auth/AuthContext` desde `src/features/*`. Solución: cambiar la ruta a `../auth/AuthContext`; `npm run build` volvió a pasar.
- **Error de ESLint preexistente en `AuthContext.jsx:60` — RESUELTO.** Causa: la regla `react-refresh/only-export-components` marcaba el export de `useAuth` junto al componente `AuthProvider`; se reproducía con el archivo original de `main`. Solución: mover `useAuth` y el objeto `AuthContext` a `src/features/auth/useAuth.js`, dejar `AuthContext.jsx` con un único export de componente y actualizar los cinco imports consumidores. `npm run lint` termina sin errores.
- **Push desde la carpeta equivocada.** Causa: la terminal estaba abierta en la carpeta padre y no en la del sitio, así que se subió un commit casi vacío. Solución: repetir el proceso dentro de la carpeta correcta y hacer un push forzado una sola vez, porque el repo remoto solo tenía ese commit; luego eliminar el `.git` sobrante de la carpeta padre.

- **Acentos degradados a `?` en el bloque de Sala virtual.** Causa: una edición anterior redirigía la salida de PowerShell al archivo y la terminal no conservaba UTF-8, de modo que varias tildes de la ventana quedaron sustituidas por signos de interrogación. Solución: restaurar el bloque desde `git show HEAD:...` con un script UTF-8, confirmar con `repr()` que el archivo real estaba limpio y usar desde entonces Python con `encoding='utf-8'` y `newline='\n'`; `git grep -nE "[A-Za-zñ]\?[a-zñ]"` solo devuelve los dos binarios conocidos y ningún archivo de texto.

## Verificacion de la mejora de login/registro (2026-12-09)
- Rama: feature/rediseno-3d. Baseline antes de cambios (build): 2206 modulos; JS principal 291,44 kB (90,51 kB gzip); CSS 41,49 kB (10,03 kB gzip); AmbientDepth JS 3,66 kB (1,32 kB gzip); AmbientDepth CSS 2,58 kB (0,87 kB gzip).
- Cambios: AmbientDepth con movimiento propio continuo por capas (18-28 s) y mayor presencia manteniendo la franja reservada sin texto; login/registro con campos icono+foco sky, toggle de contrasena accesible (aria-pressed/aria-label), boton degradado con flecha, aviso chip, enlaces con subrayado animado y entrada escalonada. Copia cambiada solo en marca/titulo pedido: login "Bienvenido a EquilibrIA"; registro "Crea tu cuenta en EquilibrIA" y subtitulo con "EquilibrIA".
- npm run lint: OK. npm run build: OK (2206 modulos). Despues: JS principal 295,09 kB (90,88 kB gzip); CSS 45,64 kB (10,91 kB gzip); AmbientDepth JS 3,66 kB (1,32 kB gzip); AmbientDepth CSS 4,13 kB (1,17 kB gzip).
- Verificacion visual/funcional (Vite local + CDP/Chrome headless): 1440x900 y 390x844 sin overflow (scrollWidth = viewport). Login muestra h1 correcto, autocomplete="email" y "current-password", campos 16px, toggle 44x44 con aria-pressed/aria-label y cambio real a type="text" al pulsar. Login incorrecto mantiene ruta y muestra error con role="alert"; login correcto (paciente@equilibria.com / 123) redirige a /dashboard-paciente.
- Contraste panel login (texto sobre navy #0e2432, sin superposicion visual): blanco 15,94:1 y mist 11,08:1 (minimo >=11,08:1) en 1440/390. AmbientDepth activo en modo normal (is-active, animaciones running) y decorativo aria-hidden="true".
- prefers-reduced-motion: reduce: elementos .auth-page__reveal visibles de inmediato (opacity 1, transform none, animation none); AmbientDepth sin is-active y capa de escena pausada (sin animacion de movimiento). Registro verificado en 390/1440 con marca EquilibrIA, autocomplete email/new-password, toggle accesible, aviso chip, enlaces y sin overflow.
- Marcas escritas como "Equilibria" (no cambiadas fuera de login/registro, por instruccion): README.md (titulo/textos), index.html (title), MEMORY/design.md, MEMORY/context.md (varias menciones historicas). Las ocurrencias en UI fuera de auth ya usan EquilibrIA.

## Verificacion del rediseño del panel del paciente (2026-12-09)
- Rama: feature/rediseno-3d (4 commits nuevos, uno por ventana: Resumen, Solicitar cita, Historial, Sala virtual). Alcance: solo src/features/patient/PatientDashboard.jsx y estilos bajo .dashboard-page--patient en src/index.css; no se tocó login, landing, panel de psicóloga, auth/rutas/Supabase ni dependencias.
- Baseline antes de Fase 2 (build): 2206 modulos; JS 295,09 kB / 90,88 kB gzip; CSS 45,64 kB / 10,91 kB gzip; AmbientDepth JS 3,66 / 1,32 kB gzip; CSS 4,13 / 1,17 kB gzip. Después: lint OK; build OK (2206 modulos). JS 301,92 kB / 92,96 kB gzip; CSS 57,34 kB / 12,40 kB gzip; AmbientDepth JS 3,66 / 1,32 kB gzip; CSS 4,13 / 1,17 kB gzip.
- Verificación funcional (Vite local + CDP): paciente login OK -> /dashboard-paciente. Cambio de ventana OK (Resumen/Solicitar/Historial/Sala virtual). Solicitud: submit agrega registro "Solicitada" al historial, limpia textarea, muestra aviso en página con role="status" y botón de cierre accesible (sin alert()). Historial: grupos "Próximas/Anteriores", 2 listas ol.dashboard-page__timeline, 6 ítems, nueva solicitud visible con "Pendiente de asignación". Sala virtual: botón "Unirse a la videollamada" deshabilitado y badge "Próximamente". Cerrar sesión redirige a /login.
- Panel psicóloga (antes/después, captura 1440 y 390): sin clase dashboard-page--patient, scrollWidth==innerWidth (1440/390), mismo encabezado "Bienvenida, Especialista de ejemplo"; no se observaron cambios.
- Responsive: 390 y 1440 sin overflow horizontal en las 4 ventanas del paciente (scrollWidth==innerWidth). Contraste medido (muestras reales): hero navy h1 15,94:1, texto 11,08:1, eyebrow 8,34:1 sobre #0e2432; textos de tarjetas 15,11:1 / 6,06:1 sobre superficie suave (>=AA). Anillo de progreso aria-hidden con valor textual "78%". prefers-reduced-motion: reduce: panel sin animación (opacity 1, transform none, animation none) y AmbientDepth inactivo/pausado.

## Verificacion de orden visual del panel del paciente (2026-12-10)
- Rama: feature/rediseno-3d. Commits: 1b7490b Resumen, 86ab68a Solicitar cita, 31cff20 Historial, 2fd45d0 Sala virtual (un commit por ventana). Alcance: solo PatientDashboard.jsx y estilos .dashboard-page--patient en index.css.
- Antes (medido 1440): 8 tamaños (12,14,16,18,24,27,34,68), pesos 400/700/800, radios 8/14/22/50/999, 6 textos en mayúscula; métricas 260x292 con hueco derecho; consejos 260x189. Después: 5 tamaños (14,16,20,28,40), pesos 400/600/700, radios 12/20/999; métricas 4x3 col alineadas (misma fila, sin hueco), consejos 3x4 col; 78% solo una vez (anillo); etiquetas decorativas eliminadas; aviso “Datos de ejemplo” único por pantalla.
- Solicitar cita: formulario/lateral con align-items: stretch (misma altura) y aviso de confirmación ajustado a contenido (fit-content), texto de seguimiento sin prometer función inexistente.
- Lint OK. Build OK (2206 módulos). Antes build (post-ronda anterior): JS 301,92 kB / 92,96 kB gzip, CSS 57,34 kB / 12,40 kB gzip. Después: JS 302,31 kB / 93,05 kB gzip, CSS 70,08 kB / 13,60 kB gzip.
- Verificación CDP 1440/768/390: sin overflow horizontal en las 4 ventanas. Tablet 768: métricas 2x2, consejos 3 columnas (sin huérfanas). Menú “Próximamente” en misma fila alineado a la derecha. Foco visible/objetivos >=44px conservados.

## Correccion de CSS duplicado del panel del paciente (2026-12-13)
- Se elimino un segundo bloque duplicado de estilos .dashboard-page--patient en src/index.css que se pisaba con el bloque principal. Efecto del bug: en tablet (700-899 px) el hero, "Solicitar cita" y "Sala virtual" volvian a una columna y los consejos quedaban en 3 columnas de ~103 px en movil (390 px).
- Se corrigio la regla base de .dashboard-page__grid--tips a 1 columna en movil (span 12) y 3 columnas desde 700 px (span 4, >=200 px por tarjeta). Se restauro el @media (min-width: 900px) que quedo incompleto al limpiar el bloque.
- Verificacion en vivo (Vite + CDP, datos ficticios): 1440/768/390 sin overflow horizontal; metricas 4 en fila (1440) y 2x2 (768); consejos 3 en fila (1440/768) y 1 columna (390); formulario/aside misma altura; aviso de confirmacion ajustado al contenido.
- npm run lint: OK. npm run build: OK (2206 modulos). CSS del build paso de 70,07 kB / 13,60 kB gzip a 61,49 kB / 13,04 kB gzip por el bloque duplicado eliminado; JS se mantuvo en 302,31 kB / 93,05 kB gzip.

## Rediseno Fase 2 del panel del paciente, ventana Resumen (2026-12-13)
- Rama `feature/rediseno-3d`. Nueve commits, uno por bloque: 0e29a0b bienvenida, c8c0885 visual ambiental, c51768b metricas, 806d4b4 consejos, 6422cf6 encabezados, bd7a05f tipografia, f582460 espaciado, 5638bf4 movil y ad3dc15 iconos. Alcance: solo `PatientDashboard.jsx` y estilos bajo `.dashboard-page--patient` en `index.css`.
- Medicion con Chrome 158 headless y CDP sobre `vite preview`, con la cuenta ficticia del prototipo. Escritorio 1440: pagina 917 px de alto, bienvenida 233 px, tres tarjetas en fila con x 298,5 / 669,2 / 1039,8 y ancho 346,7 px, alto de metricas 171,9 px, consejos 132 px, huecos entre secciones 32 px y entre tarjetas 24 px. 1280: pagina 938 px, tarjetas de 308,3 px. 1024: pagina 991 px, tarjetas de 223 px (>=200). 900: el area de contenido queda en 593 px, asi que las tarjetas pasan a 1 columna (593 px) y la pagina mide 1456 px; no se permite 2 + 1.
- Tablet 768: tres columnas de 224,3 px (>=200), pagina 991 px. 699: tres columnas de 206,3 px, bienvenida apilada de 408 px. Movil 390: 1 columna de 358 px, pagina 1729 px (<=1800), sin desbordamiento horizontal en ningun ancho.
- Bienvenida en escritorio 233 px (<=260) y 256,4 px a 900; en una columna crece a 408/467 px por el apilado de la copia y la tarjeta de cita. Hueco inferior interno de tarjetas 17 px (<=24). La pagina mide 917/938/991 px en 1440/1280/1024 (<=1000); a 900 sube a 1456 px porque la regla de 200 px obliga a una columna.
- Tipografia: 5 tamaños por vista (14, 16, 20, 28 y el `clamp` de 32,96-34,88 px del H1, dentro de 32-36) y 3 pesos (400, 600, 700), sin 800. Tracking -0,02 em en H1 y titulos de seccion, -0,01 em en valores y titulos de consejo; `font-variant-numeric: tabular-nums` en los valores. «78 %» aparece una sola vez.
- Contraste medido con los colores computados: texto minimo 4,65:1 (insignia de estado), cuerpo 6,06:1, H1 15,94:1, texto del hero 11,08:1; iconos decorativos 6,15-14,78:1 y icono de seccion 6,22:1 (>=3:1). Foco visible global de 3 px con `outline-offset: 3px` y `--color-sky` dentro del hero navy. Objetivos tactiles del panel: navegacion 48,4 px, cerrar sesion 44 px y CTA 44 px; los botones de 36/38 px son el menu y el cierre de la barra superior compartida, fuera del alcance de esta fase.
- `AmbientDepth` en la barra lateral: tarjeta de 208x176 px con radio 20, situada antes de «Cerrar sesión», presente en Resumen, Solicitar cita, Historial y Sala virtual, y en el menu movil. Con `prefers-reduced-motion: reduce` no hay animaciones activas.
- Verificacion: `npm run lint` OK y `npm run build` OK (2206 modulos). Build antes de la fase: JS 302,34 kB / 92,99 kB gzip y CSS 61,49 kB / 13,04 kB gzip. Despues: JS 302,52 kB / 93,01 kB gzip y CSS 63,13 kB / 13,34 kB gzip. `git grep -nE "[A-Za-zñ]\?[a-zñ]" -- src MEMORY AGENTS.md` solo encuentra binarios; no quedan selectores huerfanos de las clases retiradas.
- Pendiente anotado: sigue habiendo reglas duplicadas en `index.css` fuera de los bloques reescritos (por ejemplo `.dashboard-page__sidebar` y `.dashboard-page__main` aparecen dos veces por la convivencia de estilos compartidos con la psicologa). No se limpiaron en esta fase para no tocar estilos compartidos; la limpieza global queda para una tarea aparte.


## Cierre de la Fase 2 y Fase 2b del panel del paciente (2026-12-18)
- Rama `feature/rediseno-3d`, sin merge. Cierre de Fase 2: `804a56a` orbe de equilibrio y `f3d0601` línea de neón en `design.md`. Fase 2b: `c3051cb` Solicitar cita, `e52ec5a` Historial y `abce647` Sala virtual (un commit por ventana, con el ajuste de altura integrado en el primero). Sigue pendiente el push; no se inició la Fase 3 de modo oscuro.
- Verificación en vivo con Vite + Chrome 158 headless y CDP, cuenta ficticia `paciente@equilibria.com`: 1440, 900 y 390 px sin desbordamiento horizontal (`scrollWidth === innerWidth` en las tres ventanas y ningún elemento visible fuera del viewport; el menú lateral cerrado queda fuera de pantalla por diseño). A 1440 y 900, tarjeta de formulario y lateral con la misma altura (486 px y 567 px), textarea creciendo a 283/341 px y botón a 24 px del borde inferior (25 px contando el borde de 1 px). A 390 las tarjetas se apilan y no hay desbordes. Sala virtual: 760 px a 1440, 608 px a 900 y 358 px a 390, siempre centrada dentro del área de contenido; icono de 56 px.
- Contraste real medido: texto mínimo 4,65:1 (aviso de confirmación y ficha de confirmada), cuerpo 6,40:1, botón primario 7,25:1, texto sobre navy de 6,74 a 15,94:1; iconos mínimo 4,65:1 (marcador de confirmada) y 5,34:1 (pendiente), todos por encima de 3:1; borde de control mínimo 3,24:1 (contorno del textarea) y borde punteado del botón deshabilitado 8,95-11,08:1. El filete de 5 px y los marcadores de línea de tiempo son decorativos, según `design.md`.
- `npm run lint` y `npm run build` correctos tras cada ventana y tras el rebase. Última compilación: JS 302,36 kB / 93,08 kB gzip; CSS 73,78 kB / 16,59 kB gzip; `EquilibriumOrb` CSS 2,23 kB / 0,80 kB y JS 2,04 kB / 0,76 kB. `AmbientDepth` permanece porque siguen usándolo login y el panel de la psicóloga.
- `git grep -nE "[A-Za-zñ]\?[a-zñ]" -- src MEMORY AGENTS.md` solo encuentra los dos PNG; acotado a `*.js`, `*.jsx`, `*.css` y `*.md` no devuelve nada. `git --no-pager diff --numstat -- MEMORY AGENTS.md` sin borrados ajenos: solo altas.
- Queda para el cierre: subir la rama sin merge y detenerse para revisión. Fase 3 (modo oscuro, selector y preferencias) no se tocó.

## Fase 1 del panel de la psicóloga, commit 1 — estructura y Tablero (2026-12-19)
- Rama `feature/rediseno-3d`. Se reescribió `src/features/psychologist/PsychologistDashboard.jsx` y se añadió el bloque `.dashboard-page--psychologist` al final de `src/index.css`, más los encabezados del modificador en la regla tipográfica compartida. El panel del paciente quedó intacto. Los datos de pacientes, solicitudes, citas e historial son ficticios y están marcados como tales; las fechas son relativas al día actual.
- El Tablero queda con bienvenida compacta de una fila, «Ver agenda completa» funcional, agenda de hoy con tres citas y estados del Historial del paciente, y cuatro métricas debajo. «Iniciar videollamada», «Grabaciones», «Configuración» y las acciones sin lógica real usan `aria-disabled="true"` con «Próximamente»; Aceptar y Rechazar muestran confirmación en página con `role="status"`, sin `alert()`.
- Verificación: `npm run lint` OK y `npm run build` OK (2209 módulos). Build tras este commit: JS 306,38 kB / 93,31 kB gzip; CSS 83,92 kB / 17,51 kB gzip (antes de la fase: 302,36 kB / 93,08 kB y 73,78 kB / 16,59 kB). `git grep -nE "[A-Za-zñ]\?[a-zñ]" -- src MEMORY AGENTS.md` solo marcó los dos binarios conocidos; acotado a texto no devuelve nada. `git --no-pager diff --numstat -- MEMORY AGENTS.md` con solo altas. UTF-8 sin BOM y LF comprobados en los dos archivos tocados.
- Cadenas clínicas detectadas en el panel del paciente (NO modificadas, para decisión de Leon): `src/features/patient/PatientDashboard.jsx` línea 23 «Ejercicio de 2 minutos para calmar la mente y bajar el estrés.», línea 83 «Terapia cognitivo-conductual para ansiedad», línea 92 «Seguimiento y plan de tratamiento», línea 101 «Primera consulta - evaluación inicial», línea 74 «Revisión mensual y evaluación de progreso», línea 213 «Última sesión completada con éxito», línea 311 «ver tu progreso en salud mental», línea 394 « Cuéntanos brevemente cómo te sientes o el motivo de la consulta.» y línea 402 la etiqueta «Motivo de la consulta...».
- Reglas duplicadas detectadas sin limpiar: `.dashboard-page--depth .dashboard-page__main`, `.dashboard-page--depth .dashboard-page__grid .ui-card` y el hover asociado aparecen dos veces en `index.css` (líneas 935-945 y 1851-1861). Quedan para una limpieza aparte, fuera de esta tarea.
- Sigue: commit 2 (Agenda) con rejilla ARIA y pruebas de teclado; al cerrarlo se hará push y se detendrá la ejecución hasta confirmación de Leon.

## Fase 1 del panel de la psicóloga, commit 2 — Agenda (2026-12-19)
- Se sustituyó el marcador de «Próximamente» de Agenda por la ventana completa en `PsychologistDashboard.jsx`: selector Semana/Mes con `aria-pressed`, navegación Anterior/Hoy/Siguiente, filtro por estado y «Nueva cita» con formulario en memoria (fecha, hora, tipo y paciente ficticio). El detalle inferior muestra las citas del día con el color de estado del Historial del paciente, «Ver detalle» expandible e «Iniciar videollamada» deshabilitado con «Próximamente». La confirmación del formulario usa `role="status"` y dice «Solo en memoria». No hay dependencias nuevas, red, exportación ni persistencia.
- Calendario sin librería: rejilla CSS de 7 columnas con estado local (`view`, `anchorDate`, `selectedDate`, `focusedDate`, `statusFilter` y `appointments`). Patrón ARIA completo comprobado en vivo: semana con 2 filas, 7 celdas y 7 cabeceras; mes con 7 filas, 42 celdas y 7 cabeceras; un solo `tabIndex=0`, `aria-selected` en todas las celdas y `aria-current="date"` en hoy.
- Verificación real con Vite + Chrome 158 headless y CDP, cuenta ficticia `luisa@equilibria.com`: 29/29 comprobaciones correctas. Teclado: 14/14 movimientos y selecciones (Flechas, Inicio, Fin, RePág, AvPág, Enter y Espacio) en semana y mes. Formulario: aviso «Cita ficticia registrada el 2026-12-13 a las 4:45 PM. Solo en memoria.» y la cita aparece en el día elegido. Contraste: texto 6,40-15,01:1, insignia 8,34:1, bordes de control 3,37:1 e icono seleccionado 6,15:1. Objetivos táctiles: botones 44 px, celdas 66,39 px, chips 56 px y campos 44 px.
- Diseño responsive: 1440/900/390 px sin desbordamiento horizontal (`scrollWidth` 1425/885/390). A 900 la barra termina en x=260 y el calendario empieza en x=301, sin solape. A 390 la rejilla semanal se sustituye por chips con `aria-pressed` y la palabra «Seleccionado» además del color; la rejilla mensual conserva celdas de 44 px.
- `npm run lint` OK y `npm run build` OK (2209 módulos). Build final del commit: JS 316,80 kB / 95,87 kB gzip; CSS 90,97 kB / 18,39 kB gzip. Antes de la fase: JS 302,36 kB / 93,08 kB y CSS 73,78 kB / 16,59 kB; tras el commit 1: JS 306,38 kB / 93,31 kB y CSS 83,92 kB / 17,51 kB. `git grep -I -nE "[A-Za-zñ]\?[a-zñ]" -- src MEMORY AGENTS.md` sin resultados; la orden sin `-I` solo marca los dos binarios conocidos. `git --no-pager diff --numstat -- MEMORY AGENTS.md` solo con altas. UTF-8 sin BOM y LF en los archivos tocados.
- Reglas duplicadas detectadas y NO limpiadas: `.dashboard-page--depth .dashboard-page__main`, `.dashboard-page--depth .dashboard-page__grid .ui-card` y su `:hover` aparecen dos veces (líneas 935-945 y 1851-1861 de `index.css`); `.dashboard-page__visual-slot` y `.dashboard-page__visual-slot--psychologist` también aparecen dos veces (951/958 y 1867/1874). Reglas sin uso tras la reescritura: `.dashboard-page__visual-slot`, `.dashboard-page__visual-slot--psychologist`, `.dashboard-page__example`, `.dashboard-page__subheading` y `.dashboard-page__appointment-actions`. No se hizo limpieza global.
- Siguiendo la parada acordada: tras este commit se hace push de `feature/rediseno-3d` y se detiene antes de los commits 3 a 6.
