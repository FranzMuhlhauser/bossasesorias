# FAQ pendientes de validación

Las tres páginas de servicio (`/soluciones/tecnologia`, `/soluciones/gestion-legal`, `/soluciones/bienestar-seguridad`) muestran ahora un bloque de preguntas frecuentes visible y el JSON-LD `FAQPage` se genera desde esa misma lista.

Solo se publicó lo que el sitio ya afirmaba. **Nada de esta tabla está publicado**: ni en el HTML visible ni en los datos estructurados. Cuando el cliente confirme el dato, se agrega la pregunta a la constante `faqs*` de la página correspondiente (`faqsTecnologia`, `faqsLegal`, `faqsBienestar`) y el acordeón y el JSON-LD se actualizan solos.

## Tabla de pendientes

| Pregunta | Página | Dato que falta | Quién debe validarlo |
|---|---|---|---|
| ¿Esta capacitación es SENCE? | `/soluciones/capacitaciones` (fuera de esta tarea; aplica a las tres páginas de servicio cuando se ofrezcan capacitaciones) | Si BOSS está registrada como OTEC o si sus capacitaciones tienen franquicia SENCE, con qué código y para qué cursos | Cliente (BOSS Asesorías) |
| Si no lo hacemos, ¿tiene alguna implicancia legal? | Las tres páginas de servicio | Por cada materia: qué norma obliga, a quién aplica y qué sanción o contingencia concreta existe. No se puede responder en genérico sin afirmar algo que después no se sostenga | Cliente / asesor legal de BOSS |
| ¿Cuánto tiempo requiere dejar esto en orden? | Las tres páginas de servicio | Plazo real de implementación por servicio y tamaño de empresa (semanas, meses, hitos) | Cliente (equipo de operaciones) |
| ¿Qué servicios de ciberseguridad ofrecen para empresas chilenas? | `/soluciones/tecnologia` | Si BOSS realiza auditorías de seguridad, protección contra ransomware o gestión de identidad digital, o si la ciberseguridad se cubre solo con soporte, respaldos y recuperación de datos | Cliente (área tecnología) |
| ¿Qué documentos se necesitan para la gestión de contratos laborales? | `/soluciones/gestion-legal` | Lista exacta de documentos que BOSS pide al inicio (contrato vigente, anexos, finiquitos, libros de asistencia, liquidaciones…) | Cliente (área legal) |
| ¿Cada cuánto deben realizarse las evaluaciones de puestos de trabajo? | `/soluciones/bienestar-seguridad` | Periodicidad que BOSS recomienda o que exige la norma, y si depende del tipo de puesto | Cliente (área prevención) |
| ¿Qué normativas chilenas aplican a la vigilancia de la salud? | `/soluciones/bienestar-seguridad` | Confirmación de las normas citadas (Ley 16.744, DS 594, protocolos del MINSAL) y de cuáles cubre BOSS efectivamente | Cliente / asesor legal de BOSS |

## Preguntas que se quitaron del JSON-LD

Estas ya estaban declaradas en los datos estructurados sin bloque visible y no tenían respaldo verificable en el sitio. Se retiraron del JSON-LD y quedan en la tabla de arriba:

| Página | Pregunta retirada | Motivo |
|---|---|---|
| `/soluciones/tecnologia` | ¿Qué servicios de ciberseguridad ofrecen para empresas chilenas? | La respuesta anterior prometía auditorías, antiransomware y gestión de identidad, que no aparecen en ninguna parte del sitio |
| `/soluciones/gestion-legal` | ¿Qué documentos se necesitan para la gestión de contratos laborales? | El listado de documentos no está publicado ni confirmado |
| `/soluciones/bienestar-seguridad` | ¿Cada cuánto deben realizarse las evaluaciones de puestos de trabajo? | Es un plazo y no hay dato confirmado |
| `/soluciones/bienestar-seguridad` | ¿Qué normativas chilenas aplican a la vigilancia de la salud? | Cita normas y su aplicabilidad; requiere validación legal |

## Afirmaciones retiradas de las respuestas (revisión de trazabilidad)

Regla aplicada: cada afirmación de una respuesta debe rastrearse hasta una frase
ya publicada en el sitio. Como el acordeón y el JSON-LD salen de la misma
constante, todo lo de esta tabla desaparece de los dos a la vez.

| Página | Afirmación retirada | Motivo |
|---|---|---|
| `/soluciones/tecnologia` | «…sitios web corporativos y de e-commerce» | El cliente confirmó que no está entre los servicios publicados |
| `/soluciones/tecnologia` | «Partimos con un diagnóstico del estado actual de tus equipos, sistemas y sitio web…» | El cliente pidió no prometer un diagnóstico específico en «¿Ustedes se manejan en esto?» |
| `/soluciones/tecnologia` | «así que no necesitas saber de tecnología para empezar» / «No necesitas preparar nada técnico por tu cuenta» | Promete que el cliente no tiene que preparar nada; no está publicado |
| `/soluciones/tecnologia` | «Con eso hacemos el diagnóstico» (en «¿Qué necesitan que hagamos nosotros?») | Se quitó junto con el anterior para que la página no prometa ningún diagnóstico |
| `/soluciones/gestion-legal` | «así que no necesitas dominar la normativa para empezar» | Reaseguración sin respaldo publicado |
| `/soluciones/gestion-legal` | «…y antecedentes de tu operación— y la información de tu equipo» / «tú validas la información del negocio» | No hay frase publicada que describa ese paso |
| `/soluciones/bienestar-seguridad` | «así que no necesitas ser experto en prevención para empezar» | Reaseguración sin respaldo publicado |
| `/soluciones/bienestar-seguridad` | «…la información de tu equipo y la documentación que ya tengas» / «tú participas en la definición de prioridades» | No hay frase publicada que describa ese paso |

### Pendiente para el cliente (fuera de esta revisión)

| Dónde | Frase que queda | Qué falta confirmar |
|---|---|---|
| `/soluciones` (tarjeta «Creación de Páginas Web a Medida») | «Diseño y desarrollo de sitios web corporativos y e-commerce» | Si también hay que quitarla, al igual que en la FAQ de Tecnología. No se tocó porque la instrucción fue quitarla solo de la FAQ |
| `/contacto` (FAQ «¿Cómo comienza el trabajo con BOSS Asesorías?» y titular del formulario) | «te contactaremos a la brevedad» | El plazo real de primera respuesta. Hasta que el cliente lo confirme no se publica ninguna cifra |
| `/soluciones` (FAQ «¿Cómo sé qué solución tecnológica necesita mi empresa?») | «Realizamos un diagnóstico digital gratuito…» | Si el diagnóstico digital es efectivamente gratuito: es una promesa de precio que solo el cliente puede confirmar |

## Preguntas que sí quedaron publicadas

| Página | Preguntas |
|---|---|
| `/soluciones/tecnologia` | «¿Ustedes se manejan en esto?», «¿Qué necesitan que hagamos nosotros?», «¿Qué tipos de desarrollo web ofrecen?», «¿Cómo integran inteligencia artificial en las empresas?» |
| `/soluciones/gestion-legal` | «¿Ustedes se manejan en esto?», «¿Qué necesitan que hagamos nosotros?», «¿Cómo afecta la Ley de 40 Horas al cálculo de remuneraciones?», «¿Qué incluye la administración de edificios y condominios?» |
| `/soluciones/bienestar-seguridad` | «¿Ustedes se manejan en esto?», «¿Qué necesitan que hagamos nosotros?», «¿Qué incluye una asesoría en prevención de riesgos laborales?» |

Cada respuesta se apoya en texto que ya existía: la descripción de los servicios de cada página, los pasos `HowTo` de la misma página y, en el caso de la Ley de 40 Horas, el artículo `/blog/ley-40-horas`.
