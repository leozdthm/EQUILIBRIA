# Progreso del proyecto

Ãšltima actualizaciÃ³n: 2026-11-29

## Hecho
- Repositorio creado en GitHub y sitio base subido a `main`.
- `AGENTS.md` y `MEMORY/` creados con la plantilla del proyecto (incluye `design.md`).
- ReorganizaciÃ³n aplicada en la rama `refactor/estructura-carpetas`: `src/app/`, `src/features/{auth,landing,patient,psychologist}` y `src/shared/assets/`; `main.jsx` e `index.css` siguen en la raÃ­z de `src/`.
- Creadas `supabase/`, `tests/` y `docs/` con `.gitkeep`.
- Actualizados `AGENTS.md`, `MEMORY/decisions.md` y la ruta del logo en `MEMORY/design.md`.
- Corregido el error de lint en la rama `fix/lint-useauth`: `useAuth` y `AuthContext` viven ahora en `src/features/auth/useAuth.js`.
- Fase 2 del rediseÃ±o visual en `feature/rediseno-visual`: tokens CSS, fuentes autoalojadas, `lucide-react` y componentes compartidos en `src/shared/components/`. ContinÃºan las fases 3, 4 y 5.
- Fase 3 del rediseÃ±o visual: inicio rehecho con las secciones de `MEMORY/context.md`, aviso fijo de crisis, hueco pendiente para imÃ¡genes y contenido inventado eliminado. Aprobada por el usuario.
- Fase 3b del rediseÃ±o visual: cabecera fija con accesos siempre visibles, menÃº mÃ³vil accesible, resaltado de secciÃ³n activa, â€œSaltar al contenidoâ€, â€œVolver arribaâ€ y pie con columnas, placeholders y crÃ©dito a AutoDev.
- `MEMORY/design.md` se corrigiÃ³ el 2026-11-28: se restaurÃ³ desde `main` y se ampliÃ³ con la secciÃ³n final â€œTokens de diseÃ±o (nombres)â€; los valores y el motivo de los cambios siguen en `MEMORY/decisions.md`.
- `AGENTS.md` documenta el uso de `src/shared/assets/brand/`.
- Fase 4 del rediseÃ±o visual: login y registro rediseÃ±ados con componentes compartidos, estilos bajo `.auth-page`, datos ficticios marcados y espacios â€œPrÃ³ximamenteâ€ para video/IA. Aprobada por el usuario; colores de estado confirmados.
- Fase 5 del rediseÃ±o visual: paneles de paciente y psicÃ³loga rediseÃ±ados con `Card`, `Field`, `Button`, `Badge` e `Icon`, estilos bajo `.dashboard-page`, datos anonimados y marcados como ficticios, y accesos de video deshabilitados con â€œPrÃ³ximamenteâ€.
- Limpieza final: alias de compatibilidad y CSS sin uso eliminados en un commit aparte; `App.css` queda solo con `#root` y `design.md` actualiza Ãºnicamente su secciÃ³n de tokens.
- Ajustes visuales posteriores a la revisiÃ³n en `fix/ajustes-visuales` desde `main`: insignias de la barra lateral sin corte, CTA con `aria-disabled` y contraste AA, saludos con nombres de ejemplo y correo oculto a 390 px. Registrada la decisiÃ³n Manrope frente a Montserrat.
- Higiene del repositorio en `chore/higiene-repo`: `.gitignore` ampliado para excluir `.env`, `.env.*` (con `.env.example` permitido), archivos locales, `Thumbs.db`, registros rotados y rutas locales de la CLI de Supabase; `.env.example` creado sin valores.
- `README.md` propio en espaÃ±ol en lugar del de la plantilla de Vite: estado de prototipo con datos ficticios, comandos, estructura real, enlaces a `AGENTS.md` y `MEMORY/`, nota de seguridad y crÃ©dito a AutoDev.
- Fase 2 del rediseÃ±o 3D en `feature/rediseno-3d`: componente reutilizable `AmbientDepth` en `src/shared/visuals/` con capas SVG y CSS 3D, cargado de forma diferida en el login; deriva autÃ³noma en mÃ³vil, seguimiento solo de ratÃ³n y pausa con `IntersectionObserver`, Page Visibility, `prefers-reduced-motion` y `Save-Data`. `MEMORY/design.md` ampliado con una sola lÃ­nea.
- CorrecciÃ³n de legibilidad previa a la Fase 3: el visual del login pasa de superposiciÃ³n a franja inferior sin texto; `AmbientDepth` queda con la regla de no colocar brillo, lÃ­neas ni nodos detrÃ¡s de texto o datos. Contraste mÃ­nimo medido: 11,08:1 en cuatro fases a 1440 y 390 px.
- Fase 3 del rediseÃ±o 3D en `feature/rediseno-3d`: variantes `patient` y `psychologist` de `AmbientDepth` en franjas propias sin texto; profundidad sutil de tarjetas con hover CSS desactivable con movimiento reducido. Sin archivos nuevos, sin cambios de textos ni de datos y sin tocar el inicio.

## En curso
- Revisar y ajustar los ficheros de contexto.
- Registrar las funcionalidades nuevas (videollamadas y asistente de IA) y aclarar los puntos por confirmar.
- Pendientes globales: imÃ¡genes reales, lÃ­nea de emergencia, logo oficial y credenciales de prueba visibles en login.

## Pendiente (en orden)
- Completadas en fases anteriores: â€œPreparar los prompts para el agente del rediseÃ±o del sitio (incluye las pantallas nuevas)â€, â€œCompletar `MEMORY/design.md` (paleta, tipografÃ­a, componentes)â€ y â€œRediseÃ±ar el sitio (el diseÃ±o actual es genÃ©rico y simple)â€.
1. Limpieza de alias de compatibilidad y CSS sin uso (commit aparte) y reporte final.
2. Backend: login, registro y roles conectados a Supabase.
3. Definir el diseÃ±o tÃ©cnico de las videollamadas.
4. Definir el diseÃ±o tÃ©cnico del asistente de IA y cÃ³mo lo monitorea el profesional.
5. Limpiar `src/assets/react.svg` (sobrante de la plantilla de Vite; no se borrÃ³ en este refactor).
6. Crear el harness de pruebas: pruebas unitarias, pruebas de punta a punta de los flujos principales, pruebas que verifiquen que un paciente no puede leer datos de otro, y revisiÃ³n automÃ¡tica (lint, build y pruebas) en cada push.
7. Definir el despliegue.
- Conocido: el registro no redirige tras enviar el formulario (comportamiento del prototipo). No se corrige; se reemplaza al conectar Supabase Auth.

## Por verificar
- Que el `.git` sobrante de la carpeta padre en el equipo de Leon ya fue eliminado.
- `src/shared/assets/brand/autodev/autodev-logo-mono.svg` cambiÃ³ durante la Fase 3b fuera de este trabajo y quedÃ³ sin incluir en los commits; el usuario confirmÃ³ que lo resolviÃ³ y que no debe modificarse desde aquÃ­.

## VerificaciÃ³n de la Fase 3 del rediseÃ±o 3D (2026-11-29)
- `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 mÃ³dulos. JS principal 291,44 kB (90,51 kB gzip), CSS principal 41,49 kB (10,03 kB gzip), chunks de `AmbientDepth` 3,66 kB / 1,32 kB gzip (JS) y 2,58 kB / 0,87 kB gzip (CSS). `HeroVisual` sigue en 2,48 kB / 0,93 kB gzip.
- Recorrido headless con login ficticio en `/dashboard-paciente` y `/dashboard-psicologa`, a 1440 Ã— 900 y 390 Ã— 844: `scrollWidth` = ancho del viewport en los cuatro casos, ningÃºn texto de la tarjeta o del aviso intersecta la franja del visual, y el slot y el visual cargado coinciden salvo el borde de 1 px del slot.
- Contraste medido sobre pÃ­xeles reales en tres fases de la animaciÃ³n (0, 6 y 12 s de 18 s), a 1440 y 390 px y en ambos paneles: mÃ­nimo 5,34:1, por encima de AA. El color de cada texto se comparÃ³ con el fondo real de su elemento contenedor.
- El visual queda `aria-hidden="true"` y sin elementos enfocables en los cuatro casos; el foco visible lo mantiene la regla global `:focus-visible` (contorno de 3 px).
- Con `prefers-reduced-motion: reduce` el visual queda sin `is-active` y con `animation-play-state: paused`. Al desplazar la franja fuera de pantalla a 390 Ã— 300 tambiÃ©n queda pausado. Page Visibility y `Save-Data` siguen cubiertos por el mismo componente.

## VerificaciÃ³n de la correcciÃ³n de contraste (2026-11-29)
- `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 mÃ³dulos: JS principal 290,62 kB (90,42 kB gzip), CSS principal 40,84 kB (9,93 kB gzip), chunks de `AmbientDepth` 3,66 kB / 1,32 kB gzip (JS) y 2,58 kB / 0,87 kB gzip (CSS).
- Capturas headless en 1440 Ã— 900 y 390 Ã— 844 en cuatro fases de la animaciÃ³n de 18 s: 0, 4,5, 9 y 13,5 s. Se congelÃ³ cada fase con `animation-delay` negativo y `animation-play-state: paused` para medir el peor instante.
- Se comparÃ³ el color calculado de `h2`, el pÃ¡rrafo y los elementos de la lista contra pÃ­xeles reales del fondo en los mÃ¡rgenes del panel. Todas las muestras dieron `rgb(14, 36, 50)`; el contraste mÃ­nimo fue 11,08:1 en ambos anchos. El blanco del `h2` queda por encima de ese valor.
- Sin cambios de textos ni de tamaÃ±os de letra; el slot y el fallback siguen ocupando exactamente la misma franja inferior.

## VerificaciÃ³n de la Fase 2 del rediseÃ±o 3D (2026-11-29)
- Antes: `npm run build` con 2204 mÃ³dulos; JS principal 290,08 kB (90,22 kB gzip), CSS principal 40,31 kB (9,80 kB gzip) y chunk de `HeroVisual` 2,48 kB (0,93 kB gzip).
- DespuÃ©s: `npm run lint` sin errores ni advertencias; `npm run build` correcto con 2206 mÃ³dulos. JS principal 290,59 kB (90,41 kB gzip), CSS principal 40,80 kB (9,92 kB gzip); chunks nuevos de `AmbientDepth`: JS 3,66 kB (1,32 kB gzip) y CSS 2,58 kB (0,87 kB gzip). `HeroVisual` queda igual. Incremento total al abrir el login: ~2,50 kB gzip.
- Chrome headless con emulaciÃ³n 390 Ã— 844: `scrollWidth` = 390, sin elementos fuera del viewport. Panel, slot y visual miden 350 Ã— 529,63 px desde el mismo origen: el fallback y el visual cargado ocupan el mismo espacio. Encabezados del panel y del formulario intactos, sin marcador de espera residual.
- Movimiento: con `prefers-reduced-motion: reduce`, `is-active` = false y `animation-play-state: paused`. Al sacar el visual de pantalla con un viewport de 390 Ã— 300, tambiÃ©n queda inactivo y pausado. Page Visibility estÃ¡ cubierto por `visibilitychange`; no se pudo forzar en headless.
- Sin dependencias nuevas; el inicio, las rutas, los textos y la autenticaciÃ³n no se tocaron.

## VerificaciÃ³n de la higiene del repositorio (2026-11-29)
- `git ls-files` sin coincidencias con `.env`, `.env.*`, `*.local`, `Thumbs.db`, `.DS_Store`, `*.log.*` ni rutas locales de Supabase: no hay archivos rastreados que deban retirarse.
- Se creÃ³ un `.env` vacÃ­o temporal: no apareciÃ³ en `git status --short` y `git check-ignore -v .env` devolviÃ³ `.gitignore:17:.env`. Se borrÃ³ despuÃ©s; `.env.example` sigue sin ignorarse y aparece como archivo nuevo.
- `npm run lint`: sin errores ni advertencias. `npm run build`: correcto (2204 mÃ³dulos transformados); JS principal 290,08 kB (90,22 kB gzip) y CSS 40,31 kB (9,80 kB gzip). Sin cambios de cÃ³digo, diseÃ±o ni dependencias.

## VerificaciÃ³n de los ajustes visuales (2026-11-29)
- `npm run lint`: sin errores ni advertencias. `npm run build`: correcto (2204 mÃ³dulos transformados); JS principal 290,08 kB (90,22 kB gzip) y CSS 40,31 kB (9,80 kB gzip).
- Chrome headless a 1440 Ã— 900: la barra lateral de la psicÃ³loga pasÃ³ de 288 px de contenido a 259/259 px (sin desbordamiento horizontal); la insignia â€œSolicitudes 2â€ y â€œPrÃ³ximamenteâ€ terminan a 222 px, dentro del borde de 260 px. TamaÃ±os de letra intactos: 14 px en la etiqueta y 12 px en la insignia.
- Chrome headless a 390 Ã— 844: en ambos paneles, en todas las pestaÃ±as y en el modal de historial no hay elementos fuera del viewport, ni texto con `scrollWidth > clientWidth` bajo `overflow: hidden`/elipsis; `document.scrollWidth` = 390 en cada caso. Antes del ajuste, el correo de la psicÃ³loga se elipsaba (142 px en 113 px).
- Los dos CTA informan `aria-disabled="true"`, `opacity: 1` y contraste 6,06:1 (color `#52616b` sobre `#f7f9fb`), por encima del mÃ­nimo AA de 4,5:1. Los encabezados muestran â€œBienvenida, Especialista de ejemploâ€ y â€œBienvenido, Paciente de ejemploâ€.

## VerificaciÃ³n de la limpieza final (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 mÃ³dulos transformados). JS principal 290,08 kB (90,22 kB gzip); CSS 39,83 kB (9,74 kB gzip), frente a 51,51 kB (11,93 kB gzip) antes de la limpieza.
- `npm run dev` + Chrome headless: recorrido de inicio, login, registro, panel del paciente y panel de la psicÃ³loga sin desplazamiento horizontal, sin errores en consola y con las mismas interacciones de la Fase 5. `--primary-purple` ya no existe en `:root`; las etiquetas â€œPrÃ³ximamenteâ€ y el aviso â€œDatos ficticiosâ€ siguen presentes.
- Los Ã­conos siguen viniendo solo de `lucide-react` a travÃ©s de `Icon.jsx`; no se aÃ±adiÃ³ ninguna dependencia ni fuente de iconos.

## VerificaciÃ³n de la Fase 5 del rediseÃ±o (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 mÃ³dulos transformados). JS principal 290,08 kB (90,22 kB gzip); CSS 51,51 kB (11,93 kB gzip).
- `npm run dev` + Chrome headless a 390 Ã— 844 y 1440 Ã— 900: sin desplazamiento horizontal en los paneles; en escritorio el panel lateral queda fijo en 260 px, el botÃ³n de menÃº se oculta y las tarjetas pasan a cuatro columnas. Sin errores en consola.
- Panel del paciente: resumen con cuatro mÃ©tricas y tres accesos rÃ¡pidos, CTA deshabilitado, aviso â€œDatos ficticiosâ€; solicitud envÃ­a el texto, muestra la alerta original y limpia el campo; el historial pasa de 5 a 6 registros con el nuevo estado â€œSolicitadaâ€; la sala virtual muestra â€œPrÃ³ximamenteâ€ y botÃ³n deshabilitado.
- Panel de la psicÃ³loga: mÃ©tricas 3 / 3 / 2 / 60, solicitudes con nombres anonimados, aceptar reduce la lista a 1 y actualiza la insignia, modales de historial y contacto abren y cierran, y las tres tarjetas del consultorio virtual estÃ¡n deshabilitadas. Se cerrÃ³ sesiÃ³n y se entrÃ³ de nuevo con el otro rol sin incidencias.
- Los textos del panel ya no contienen nombres de personas del prototipo, â€œ911â€, crÃ©ditos inventados ni salas/grabaciones simuladas. El inicio sigue cargando con su aviso de crisis.

## VerificaciÃ³n de la Fase 4 del rediseÃ±o (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2204 mÃ³dulos transformados, `âœ“ built in 4.50s`).
- `npm run dev` + Chrome headless a 390 Ã— 844 y 1440 Ã— 900: sin desplazamiento horizontal; en escritorio el panel y la tarjeta se muestran en dos columnas (464 px y 568 px). Fondo del panel navy, tarjeta blanca, campos con radio de 14 px y botÃ³n principal acero. Etiquetas de `Field` asociadas a sus campos. Sin errores en consola.
- Login: credenciales incorrectas mantienen `/login` y muestran â€œEmail o contraseÃ±a incorrectos.â€ con `role="alert"`; `paciente@equilibria.com` / `123` sigue abriendo `/dashboard-paciente`.
- Registro: rol paciente marcado por defecto, selecciÃ³n de psicÃ³loga funcional, correo repetido muestra â€œEl correo electrÃ³nico ya estÃ¡ en uso.â€ sin cambiar de ruta.
- En ambas pantallas: aviso â€œDatos de ejemploâ€ y dos etiquetas â€œPrÃ³ximamenteâ€ para videollamadas y asistente de IA, sin controles asociados.

## VerificaciÃ³n de la Fase 3b del rediseÃ±o (2026-11-28)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2203 mÃ³dulos transformados, `âœ“ built in 5.09s`). `HeroVisual` sigue en un chunk propio de 2,48 kB (0,93 kB gzip).
- `npm run dev` + Chrome headless a 390 Ã— 844, 320 Ã— 700 y 1440 Ã— 900: sin desplazamiento horizontal; cabecera `fixed` en `top: 0`; botones â€œIngresarâ€ y â€œCrear cuentaâ€ visibles con un solo principal; sin solapes entre marca, botones y menÃº; â€œVolver arribaâ€ queda por encima del aviso de crisis en mÃ³vil. Sin errores en consola.
- MenÃº mÃ³vil: `aria-expanded` pasa de `false` a `true`, Escape lo cierra y devuelve el foco al botÃ³n, y elegir un enlace lo cierra y enfoca `#servicios`.
- Orden de foco comprobado: â€œSaltar al contenidoâ€ â†’ marca â†’ enlaces de navegaciÃ³n â†’ accesos â†’ botÃ³n del menÃº. El enlace de salto aparece al enfocarse y lleva el foco a `main#contenido`.
- `IntersectionObserver` resalta las cuatro secciones con `aria-current="location"` al desplazarse; los enlaces del pie llevan al mismo destino y enfocan la secciÃ³n. El ancla queda a 80 px del borde superior (cabecera de 68 px + 12 px de margen).
- â€œVolver arribaâ€ solo aparece despuÃ©s del desplazamiento, vuelve a `scrollY: 0` y enfoca `#inicio`.
- Con `prefers-reduced-motion: reduce`: `scroll-behavior: auto`, sin visual 3D activo y navegaciÃ³n inmediata con foco en la secciÃ³n.
- Pie: lÃ­nea legal exacta â€œÂ© 2026 EquilibrIAâ€, crÃ©dito â€œDesarrollado por AutoDevâ€ con imagen monocromÃ¡tica sin enlace y `alt="AutoDev"`, logo de EquilibrIA sobre chip blanco, contacto y legales como â€œPrÃ³ximamenteâ€ o â€œpor confirmar con el clienteâ€. No se usa `autodev-app-icon.png`.

## VerificaciÃ³n de la Fase 3 del rediseÃ±o (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (2202 mÃ³dulos transformados, `âœ“ built in 14.03s`). `HeroVisual` sale en un chunk propio de 2,48 kB (0,93 kB gzip).
- `npm run dev` + Chrome headless a 390 Ã— 844 y 1440 Ã— 900: sin desplazamiento horizontal, logo cargado, cabecera `sticky`, aviso de crisis `fixed` con â€œpor confirmar con el clienteâ€, seis tarjetas de servicios/alianzas, tres pasos y hueco â€œPendienteâ€ para imÃ¡genes. Sin errores en consola.
- No aparecieron en el texto las cifras, testimonios, credenciales, nombre de la psicÃ³loga ni â€œ911â€ del prototipo anterior.
- Con `prefers-reduced-motion: reduce`, no se monta el visual 3D: queda la alternativa estÃ¡tica y `scroll-behavior: auto`.

## VerificaciÃ³n de la Fase 2 del rediseÃ±o (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (55 mÃ³dulos transformados, `âœ“ built in 1.91s`).
- `npm install` aÃ±adiÃ³ `@fontsource-variable/manrope`, `@fontsource-variable/inter` y `lucide-react`; informÃ³ avisos de auditorÃ­a previos, sin ejecutar `npm audit fix` por estar fuera de alcance.
- Las fuentes latinas descargadas por el navegador son Manrope Variable (~24,84 kB) e Inter Variable (~48,26 kB) autoalojadas; los demÃ¡s subconjuntos se emiten pero no se cargan para texto en espaÃ±ol.

## VerificaciÃ³n del refactor (2026-11-27)
- `npm run build`: correcto al final de cada grupo (51 mÃ³dulos transformados, logo incluido).
- `npm run lint`: 1 error preexistente sin cambios (`react-refresh/only-export-components` en `AuthContext.jsx:60`); no aparecieron errores nuevos.
- `npm run dev` recorrido en Chrome headless: inicio y login cargan con el logo; login como `paciente@equilibria.com` abre `/dashboard-paciente` y login como `luisa@equilibria.com` abre `/dashboard-psicologa`; `/register` muestra el formulario y lo envÃ­a, pero no redirige por la lÃ³gica previa del prototipo (`register` llama a `login` con `users` aÃºn no actualizado); `/dashboard-paciente` sin sesiÃ³n redirige a `/login`. Sin errores en consola.

## VerificaciÃ³n del fix de lint (2026-11-27)
- `npm run lint`: correcto, sin errores ni advertencias.
- `npm run build`: correcto (52 mÃ³dulos transformados).
- `npm run dev` recorrido en Chrome headless: `/dashboard-paciente` sin sesiÃ³n redirige a `/login`; login como `paciente@equilibria.com` abre el panel del paciente; login como `luisa@equilibria.com` abre el panel de la psicÃ³loga. Logos cargados y sin errores en consola.

## Errores
- **Error de lint `no-extra-boolean-cast` en el hook auxiliar de inclinaciÃ³n descartado.** Causa: `Boolean(connection?.saveData)` era redundante dentro de `setEnabled`. SoluciÃ³n: eliminar el hook completo; la profundidad de las tarjetas se resolviÃ³ con hover CSS en `index.css`, sin archivos nuevos, y `npm run lint` volviÃ³ a quedar limpio.
- **Insignias de la barra lateral cortadas y correo elipsado en mÃ³vil.** Causa: los elementos de `.dashboard-page__nav-item` tenÃ­an `min-width: auto` dentro de una rejilla y alcanzaban 266 px en una barra de 260 px, y en 390 px el correo completo competÃ­a por espacio con el menÃº y el tÃ­tulo. SoluciÃ³n: `min-width: 0` con `flex-wrap: wrap` en los elementos del menÃº, `white-space: nowrap` en la insignia y ocultar `.dashboard-page__user-email` hasta 480 px; se volviÃ³ a medir a 1440 Ã— 900 y 390 Ã— 844 sin recortes.
- **Estilos de los paneles sobrescritos por `components.css` en escritorio.** Causa: `main.jsx` importa `index.css` antes que `components.css`, y reglas como `.ui-button` y `.ui-card` tenÃ­an la misma especificidad que las nuevas clases de panel, por lo que el botÃ³n de menÃº seguÃ­a visible y las tarjetas conservaban su sombra. SoluciÃ³n: prefijar las reglas afectadas con `.dashboard-page` para subir la especificidad y fijar `width: 260px` al panel lateral en escritorio; se verificÃ³ de nuevo a 390 Ã— 844 y 1440 Ã— 900.
- **Mediciones prematuras en el recorrido headless.** Causa: el panel lateral todavÃ­a estaba terminando su transiciÃ³n de 320 ms al medirlo despuÃ©s de cambiar el viewport, y el script interpolaba funciones flecha sin parÃ©ntesis. SoluciÃ³n: esperar 700 ms tras el cambio de tamaÃ±o y envolver las funciones inyectadas entre parÃ©ntesis o asignarlas a una constante antes de usarlas.
- **Reescritura completa de `MEMORY/design.md` en la Fase 3b.** Causa: interpretÃ© â€œregistra solo los nombres de los tokensâ€ como un reemplazo del archivo y lo sobrescribÃ­ entero, borrando la frase de autoridad, Identidad, Principios, la paleta con valores hex, Movimiento y 3D, Componentes y pantallas, Accesibilidad y Reglas. SoluciÃ³n: restaurar el archivo desde `main` con `git checkout main -- MEMORY/design.md`, conservar todo el contenido aprobado, cambiar solo la frase de Estado y agregar al final â€œTokens de diseÃ±o (nombres)â€ con los alias marcados como temporales hasta Fase 5; se aÃ±adiÃ³ la regla de no reescritura a `AGENTS.md` y se revisÃ³ el diff de `MEMORY` y `AGENTS.md` antes de cerrar.
- **Cabecera recortada a 320 px de ancho.** Causa: el ancho de la marca, los dos botones y el botÃ³n del menÃº superaba el viewport, y `overflow-x: hidden` lo ocultaba en vez de evitarlo. SoluciÃ³n: media query `max-width: 400px` con menos espaciado y botones compactos; el botÃ³n del menÃº quedÃ³ en `x = 308 px` dentro de los 320 px.
- **El enlace â€œSaltar al contenidoâ€ parecÃ­a no verse al enfocarse en la verificaciÃ³n headless.** Causa: Chrome sin foco de ventana actualiza `document.activeElement` pero no aplica `:focus`, asÃ­ que la regla CSS no se activaba en el script. SoluciÃ³n: activar `Emulation.setFocusEmulationEnabled`; con foco real el enlace pasa a `top: 8px` y no hay cambio de cÃ³digo necesario.
- **Fallo transitorio del script headless de verificaciÃ³n del inicio.** Causa: una evaluaciÃ³n de `Runtime.evaluate` se ejecutÃ³ antes de que el documento estuviera listo y solo devolvÃ­a `Uncaught`, sin detalle. SoluciÃ³n: mostrar `exceptionDetails.exception.description`, esperar la navegaciÃ³n y repetir las mediciones; la verificaciÃ³n final quedÃ³ sin errores en consola.
- **Errores de lint al crear los componentes compartidos.** Causa: los alias de JSX (`as: Component` en `Button`/`Card` y `as: Heading` en `SectionHeading`) no se contabilizan como uso para `no-unused-vars`, y `HeroVisual` llamaba a `setIsActive` de forma sÃ­ncrona dentro de un efecto (`react-hooks/set-state-in-effect`). SoluciÃ³n: construir los elementos con `createElement` y derivar `active` del estado inicial y de `matchMedia`, dejando los `setState` solo en callbacks del `IntersectionObserver` y del cambio de preferencia de movimiento. `npm run lint` terminÃ³ sin errores.
- **Build roto al mover los paneles.** Causa: `PatientDashboard.jsx` y `PsychologistDashboard.jsx` seguÃ­an importando `./features/auth/AuthContext` desde `src/features/*`. SoluciÃ³n: cambiar la ruta a `../auth/AuthContext`; `npm run build` volviÃ³ a pasar.
- **Error de ESLint preexistente en `AuthContext.jsx:60` â€” RESUELTO.** Causa: la regla `react-refresh/only-export-components` marcaba el export de `useAuth` junto al componente `AuthProvider`; se reproducÃ­a con el archivo original de `main`. SoluciÃ³n: mover `useAuth` y el objeto `AuthContext` a `src/features/auth/useAuth.js`, dejar `AuthContext.jsx` con un Ãºnico export de componente y actualizar los cinco imports consumidores. `npm run lint` termina sin errores.
- **Push desde la carpeta equivocada.** Causa: la terminal estaba abierta en la carpeta padre y no en la del sitio, asÃ­ que se subiÃ³ un commit casi vacÃ­o. SoluciÃ³n: repetir el proceso dentro de la carpeta correcta y hacer un push forzado una sola vez, porque el repo remoto solo tenÃ­a ese commit; luego eliminar el `.git` sobrante de la carpeta padre.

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
- Verificación funcional (Vite local + CDP): paciente login OK -> /dashboard-paciente. Cambio de ventana OK (Resumen/Solicitar/Historial/Sala virtual). Solicitud: submit agrega registro "Solicitada" al historial, limpia textarea, muestra aviso en página con ole="status" y botón de cierre accesible (sin lert()). Historial: grupos "Próximas/Anteriores", 2 listas ol.dashboard-page__timeline, 6 ítems, nueva solicitud visible con "Pendiente de asignación". Sala virtual: botón "Unirse a la videollamada" deshabilitado y badge "Próximamente". Cerrar sesión redirige a /login.
- Panel psicóloga (antes/después, captura 1440 y 390): sin clase dashboard-page--patient, scrollWidth==innerWidth (1440/390), mismo encabezado "Bienvenida, Especialista de ejemplo"; no se observaron cambios.
- Responsive: 390 y 1440 sin overflow horizontal en las 4 ventanas del paciente (scrollWidth==innerWidth). Contraste medido (muestras reales): hero navy h1 15,94:1, texto 11,08:1, eyebrow 8,34:1 sobre #0e2432; textos de tarjetas 15,11:1 / 6,06:1 sobre superficie suave (>=AA). Anillo de progreso ria-hidden con valor textual "78%". prefers-reduced-motion: reduce: panel sin animación (opacity 1, transform none, animation none) y AmbientDepth inactivo/pausado.

## Verificacion de orden visual del panel del paciente (2026-12-10)
- Rama: feature/rediseno-3d. Commits: 1b7490b Resumen, 86ab68a Solicitar cita, 31cff20 Historial, 2fd45d0 Sala virtual (un commit por ventana). Alcance: solo PatientDashboard.jsx y estilos .dashboard-page--patient en index.css.
- Antes (medido 1440): 8 tamaños (12,14,16,18,24,27,34,68), pesos 400/700/800, radios 8/14/22/50/999, 6 textos en mayúscula; métricas 260x292 con hueco derecho; consejos 260x189. Después: 5 tamaños (14,16,20,28,40), pesos 400/600/700, radios 12/20/999; métricas 4x3 col alineadas (misma fila, sin hueco), consejos 3x4 col; 78% solo una vez (anillo); etiquetas decorativas eliminadas; aviso “Datos de ejemplo” único por pantalla.
- Solicitar cita: formulario/lateral con lign-items: stretch (misma altura) y aviso de confirmación ajustado a contenido (it-content), texto de seguimiento sin prometer función inexistente.
- Lint OK. Build OK (2206 módulos). Antes build (post-ronda anterior): JS 301,92 kB / 92,96 kB gzip, CSS 57,34 kB / 12,40 kB gzip. Después: JS 302,31 kB / 93,05 kB gzip, CSS 70,08 kB / 13,60 kB gzip.
- Verificación CDP 1440/768/390: sin overflow horizontal en las 4 ventanas. Tablet 768: métricas 2x2, consejos 3 columnas (sin huérfanas). Menú “Próximamente” en misma fila alineado a la derecha. Foco visible/objetivos >=44px conservados.

## Correccion de CSS duplicado del panel del paciente (2026-12-13)
- Se elimino un segundo bloque duplicado de estilos .dashboard-page--patient en src/index.css que se pisaba con el bloque principal. Efecto del bug: en tablet (700-899 px) el hero, "Solicitar cita" y "Sala virtual" volvian a una columna y los consejos quedaban en 3 columnas de ~103 px en movil (390 px).
- Se corrigio la regla base de .dashboard-page__grid--tips a 1 columna en movil (span 12) y 3 columnas desde 700 px (span 4, >=200 px por tarjeta). Se restauro el @media (min-width: 900px) que quedo incompleto al limpiar el bloque.
- Verificacion en vivo (Vite + CDP, datos ficticios): 1440/768/390 sin overflow horizontal; metricas 4 en fila (1440) y 2x2 (768); consejos 3 en fila (1440/768) y 1 columna (390); formulario/aside misma altura; aviso de confirmacion ajustado al contenido.
- npm run lint: OK. npm run build: OK (2206 modulos). CSS del build paso de 70,07 kB / 13,60 kB gzip a 61,49 kB / 13,04 kB gzip por el bloque duplicado eliminado; JS se mantuvo en 302,31 kB / 93,05 kB gzip.
