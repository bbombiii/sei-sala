window.SALA_CONFIG = {
 "SUPABASE_URL": "https://demo.invalid",
 "SUPABASE_ANON_KEY": "demo",
 "ALLOWED_EMAILS": ["tu-correo@ejemplo.com"],
 "OWNER_NAME": "Samuel",
 "HIDDEN_TABS": ["facturas","musica"],
 "EXAM": { "date": "2027-01-01", "title": "Exámenes", "when": "Fecha de tus exámenes", "detail": "Tus asignaturas" },
 "MODULE_ORDER": ["Asignatura 1"],
 "EXAM2": { "date": "2027-01-02", "title": "Otro", "when": "Otra fecha" },
 // Vacio a proposito: el URL del feed del diario es privado. Vive en Supabase
 // (sala_settings, clave diario_feed_url) y la app lo lee tras el login.
 "DIARIO_FEED_URL": "",
 "VAPID_PUBLIC": "",
 "TEST_BANKS": [
  { "bank": "Asignatura 1 U01", "subject": "Asignatura 1" }
 ]
};
/* En Netlify la API pasa por el proxy del propio dominio (evita bloqueos de IP de Cloudflare). */
if (/\.(netlify|vercel)\.app$/.test(location.hostname)) window.SALA_CONFIG.SUPABASE_URL = location.origin;
