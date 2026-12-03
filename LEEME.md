# SEI 5.0.12, copia limpia para tu demo

Es la web completa de SEI (HTML, CSS y JavaScript, sin compilar). No lleva datos personales ni claves: todo lo privado está sustituido por marcadores que empiezan por TU_ o por «tu-correo@ejemplo.com». Se despliega como web estática (Vercel, Netlify o Cloudflare Pages, plan gratis). Esta copia sustituye a la 4.0 limpia del 30 de noviembre.

## Lo que tienes que conectar tú

1. **Base de datos (Supabase gratis)**. Pon la referencia del proyecto en `config.js` (SUPABASE_URL) y la clave pública anon en SUPABASE_ANON_KEY. En `vercel.json` y `netlify.toml` cambia TU_PROYECTO_SUPABASE por esa referencia (el proxy evita bloqueos de red).
2. **Tablas** (con login y RLS por usuario): sala_settings (clave, valor), personalizacion, sport_sessions, test_questions, test_question_state, test_attempts, test_answers, test_summaries, jp_learning, kana_stats, quiz_results, fin_entries, tasks, notes, music, music_entries, music_reports, food_items, facturas_config, facturas, agenda_hidden, agenda_cal_hidden, topics, lessons, resources, pdfs, salud_push, push_subscriptions. **Nuevas desde la 4.0:** dinero_pagos y dinero_push (Economía > Dinero). Las columnas se ven en las llamadas `.from('tabla')` de cada .js. Si una tabla no existe, ese módulo avisa y el resto sigue funcionando.
3. **Claves guardadas en sala_settings** (tabla clave/valor, en tu base, nunca en el código): `tareas_importantes` (fechas clave con cuenta atrás), `opt_overrides` (ajustes de un solo día para Optimizar), `test_best_reset` (JSON {banco: fecha ISO}; los tests ignoran para la mejor nota los intentos anteriores), `despensa` (inventario de la compra), `diario_feed_url` (feed del podcast), `salud_AAAA-MM-DD` y `flex_AAAA-MM-DD` (pasos y ejercicios del día). Todas se crean solas al usarlas o se pueden dejar vacías.
4. **Storage**: buckets privados `music` y `personalizacion` (y `pdfs` si cargas temario).
5. **OAuth de Google Calendar**: crea un cliente OAuth tipo web en Google Cloud y pon su ID en `app.js`, constante GCAL_CID. Añade tu dominio como origen y redirección autorizada (`oauth-callback.html`). Necesitas además la función SQL `calendar_api(action, payload)` que hable con la API de Google Calendar. La Agenda espera 8 calendarios: AGENDA, DEPORTE, MÉDICOS, TAREAS, TRABAJO, VIAJES, COMIDAS, CLASE (los títulos de los eventos se muestran en mayúsculas).
6. **config.js**: tu nombre (OWNER_NAME), tu correo (ALLOWED_EMAILS), fechas de examen y asignaturas (EXAM, MODULE_ORDER, TEST_BANKS: un banco por unidad, con nombre «Asignatura UNN»), VAPID_PUBLIC si quieres notificaciones push (y la Edge Function `push-send`).
7. **Atajos de iPhone** (los tuyos, no van incluidos): pasos de Apple Salud, que escriben en salud_push o sala_settings (salud_AAAA-MM-DD); y, si quieres, el atajo de Wallet que hace POST a dinero_push con importe, comercio, tarjeta y una clave secreta tuya.
8. `app.js`: constante WA (número de WhatsApp) para el botón de ayuda, si lo usas.

## Partes que dependen de procesos externos (no funcionan solas)

- **Música**: las cifras de plataformas las rellena un proceso externo que escribe en las tablas music*. Sin él, el módulo sale vacío.
- **Salud (pasos)**: llegan del atajo de iPhone. Sin él, Deporte muestra sin datos (los contadores de flexiones, sentadillas y abdominales sí funcionan solos).
- **Podcasts / audios de cada unidad**: la app lee un feed RSS guardado en sala_settings (diario_feed_url) y los audios de Estudios. Sin feed muestra «tu diario aún no está listo».
- **Preguntas de test, temario y PDFs**: no van incluidos (son datos). Se cargan en test_questions, topics y el bucket pdfs.
- **Comida**: `comer.js` (platos, recetas, lista de la compra), `despensa.js` (correspondencia ingrediente a producto) y `comida.js` van con datos de ejemplo vacíos (un plato por franja y dos productos de muestra); pon los tuyos. Las recetas propias se guardan en la tabla food_items y el inventario (Despensa) en sala_settings.
- Las lecciones de japonés (jp-content.js y newunits*.json) sí van incluidas; el progreso se guarda en jp_learning.
- Los fondos por franja horaria (amanecer, mañana, tarde, atardecer, noche, medianoche) no van incluidos porque son imágenes de terceros con licencia de uso personal. Sin ellas la app usa un fondo degradado azul. Para activarlos, añade tus imágenes `fondo-*.webp` (ver tema.js y app.css).

## Cómo actualizar la versión

Al cambiar archivos, sube el número `?v=` de `app.js` en `index.html` y `sw.js`, y el nombre de la caché (SHELL) en `sw.js`, para que los móviles recarguen. El historial visible dentro de la app está en `SEI_HISTORY` (app.js).

El historial de cambios desde la 4.0 está en CHANGELOG.md.
