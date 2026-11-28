# Contexto del proyecto — EquilibrIA

## Qué es
EquilibrIA es una plataforma híbrida (digital y presencial) de atención psicológica para Colombia y Latinoamérica. Conecta a las personas con atención psicológica ética, accesible y continua desde cualquier lugar.

## Objetivo
Transformar el acceso a la salud mental en Colombia y Latinoamérica, integrando tecnología, ciencia y humanidad.

## Servicios (según la presentación del proyecto)
- Atención psicológica híbrida: sesiones presenciales y virtuales.
- App y sitio web personalizados.
- Elección del profesional de confianza: el paciente elige y mantiene a su psicólogo desde el primer contacto.
- Integración con EPS, empresas y colegios: remisión estructurada de pacientes y reportes de impacto.
- Seguridad y confidencialidad: cifrado de datos y protección de la información del paciente.

## Modelo de negocio
Consultas individuales y familiares, planes corporativos, remisiones institucionales, contenido digital y pruebas psicotécnicas, y comisiones del 10% por alianzas.

## Funcionalidades solicitadas por el cliente del proyecto (por implementar)
- Consultas por videollamada dentro del mismo sitio web, en un espacio tipo Meet o Zoom.
- Asistente de IA que realiza tareas monitoreadas por el profesional:
  - Enviar el resumen de cada paciente (destinatario por confirmar: el profesional).
  - Agendar citas.
  - Antes de la consulta: hacerle al paciente preguntas para adelantar la sesión. El profesional las crea y las monitorea.
  - Después de la consulta: preguntarle al paciente su nivel de satisfacción y si quedó algún tema o contexto sin comentar.
  - Lo que el paciente le comenta a la IA llega al sitio del admin (por confirmar si es el panel del administrador o el del profesional).

## Glosario
- Cliente del proyecto: quien encarga la plataforma.
- Paciente: quien recibe la atención psicológica.
- Profesional: el psicólogo que atiende y supervisa a la IA.

## Usuarios principales
- Paciente.
- Psicólogo (profesional).
- Administrador (por confirmar; se menciona un "sitio del admin").
- (Por definir) Instituciones aliadas.

## Estado técnico actual
- Repositorio en GitHub: https://github.com/leozdthm/EQUILIBRIA
- Rama principal: `main`.
- Sitio base con React, Vite y react-router; incluye página de inicio, login, registro y paneles de paciente y psicólogo.
- El login actual usa usuarios de prueba y es solo un prototipo.
- Ya existe una base de datos en Supabase; aún no está conectada al sitio.
- No hay despliegue todavía.
- Videollamadas y asistente de IA: solicitados, pero sin diseño técnico, tecnología elegida ni implementación.

## Notas
- Dueño del proyecto: Leon.
- Los datos de pacientes son sensibles: ver reglas de seguridad en `AGENTS.md`.

