# Diseño — EquilibrIA

Este archivo manda en cualquier decisión de diseño. Si algo no está definido aquí, el agente pregunta antes de inventarlo.

## Estado
Base del rediseño creada en la rama `feature/rediseno-visual`. Las pantallas se rediseñan por fases y cada cambio se registra en `decisions.md`.

## Identidad (observada en la presentación, por confirmar)
- Logo: cerebro con el símbolo psi, en azul oscuro, con el nombre EQUILIBRIA debajo. Archivo actual: `src/shared/assets/logo.jpeg`.
- Tono visual: sereno, confiable y humano; mezcla de ciencia y calidez.
- Colores observados: azules oscuros y azul acero sobre fondos blancos o muy claros con degradados suaves.
- Tipografía observada: sans-serif geométrica en negrita para títulos grandes.

## Principios
- Calma: pocas cosas por pantalla, buen espacio en blanco, sin saturar.
- Confianza: apariencia profesional y clínica, sin verse fría.
- Accesibilidad: legible en celular, buen contraste, textos claros en español.
- Privacidad visible: nunca mostrar datos reales de pacientes en pantallas de ejemplo.

## Paleta de colores (aprobada)
- Navy profundo `#0E2432`: base oscura de contraste (encabezados, secciones destacadas, pie de página).
- Texto principal `#1C2529`.
- Azul acero `#365B72`: botones y enlaces principales, con texto blanco.
- Azul niebla `#CBD9E5` y fondos `#F7F9FB` / `#FFFFFF`: tonos claros base.
- Azul cielo `#97C1DD`: acentos suaves.
- Rosa difuminado `#F2C9DD`: fondos de tarjetas, degradados suaves y brillos. Solo decorativo: nunca para texto sobre fondo claro; el texto sobre rosa va en navy.
- Orquídea `#D98BC4`: acento intermedio en ilustraciones y degradados.
- Neón, solo en detalles y sobre navy: cian `#3DDCFF` y rosa `#FF5CB8` (brillos, hover, indicadores).
- Asistente de IA: degradado de cian neón a rosa difuminado.
- Regla: tonos claros dominantes, contrastes oscuros y neón en dosis pequeñas. El rosa no debe dominar ninguna pantalla ni usarse en bloques planos grandes.
- Colores de estado: `--color-success`, `--color-success-soft`, `--color-warning`, `--color-warning-soft`, `--color-error`, `--color-error-soft`.
- Superficies y bordes: `--color-surface`, `--color-surface-soft`, `--color-border`.

## Movimiento y 3D
- El movimiento es lento y suave; todo se desactiva con `prefers-reduced-motion`.
- Micro-interacciones en CSS en botones, tarjetas y secciones al hacer scroll.
- Iconos SVG de un solo set coherente en todo el sitio.
- Un único elemento 3D protagonista en el inicio, que reacciona al cursor o al giro del celular; carga diferida y alternativa estática en equipos lentos o con movimiento reducido.

## Tipografía
- `--font-display`, `--font-body`.
- `--text-xs`, `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`, `--text-2xl`, `--text-3xl`, `--text-4xl`.
- `--weight-regular`, `--weight-semibold`, `--weight-bold`.
- `--leading-tight`, `--leading-normal`.

## Componentes y diseño de pantallas
- Componentes compartidos: `Button`, `Card`, `Field`, `Badge`, `SectionHeading`, `SiteHeader`, `SiteFooter`, `Icon`, `HeroVisual`.
- Espaciado: `--space-1`, `--space-2`, `--space-3`, `--space-4`, `--space-5`, `--space-6`, `--space-7`, `--space-8`, `--space-9`, `--space-10`, `--space-11`, `--space-12`, `--container-max`, `--section-gap`.
- Formas y elevación: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`, `--shadow-soft`, `--shadow-card`, `--shadow-neon`.
- Pantallas existentes: inicio, login, registro, panel de paciente, panel de psicólogo. Pantallas nuevas previstas: sala de videollamada, chat con el asistente de IA, cuestionarios antes y después de la consulta, y panel del administrador.

## Accesibilidad
- Foco visible: `--color-steel`; texto: `--color-text`, `--color-text-muted`, `--color-navy` sobre `--color-surface` y `--color-surface-soft`.
- Tamaños de texto: `--text-sm` en adelante; movimiento reducido con `--duration-fast`, `--duration-normal`, `--duration-slow`.

## Reglas
- Diseño pensado primero para celular y luego para escritorio.
- Un solo sistema de colores y tipografías para todo el sitio, definido aquí.