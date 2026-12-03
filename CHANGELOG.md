# Cambios desde SEI 4.0 (30 nov 2026) hasta 5.0.12 (3 dic 2026)

## 4.1 a 4.3 (1 dic)
- Diseño: paleta azul (noche, real, cielo, cian), tarjetas de cristal esmerilado. Seis temas por franja horaria (medianoche, amanecer, mañana, tarde, atardecer, noche) que cambian con el sol calculado en local (tema.js). Saludo según la hora.
- Inicio: tarjeta del día compacta («ahora: TAREA · queda X», «LIBRE» si no hay nada), degradado con el color de la tarea en curso, animaciones de entrada y contadores. Botones Actualizar, Descargar y Salir pasan a Configuración. Paleta de comandos con «Actualizar app» (Ctrl/Cmd+Mayús+U).
- Agenda: botón de tareas importantes (fechas clave con cuenta atrás; guardadas en sala_settings). Optimizar día ignora los eventos de todo el día al calcular huecos.
- Historial de versiones dentro de la app en desplegables anidados.
- Auditoría: Optimizar conserva los bloques confirmados si una creación falla y Deshacer funciona sobre ellos; los intentos de test avisan si falla el guardado del detalle; el service worker apunta siempre al app.js actual.

## 4.4 (1 dic): Dinero y Comida
- Economía agrupa Facturas, Ahorro y Dinero. Dinero: movimientos en dos widgets (Fijos y Pagos variables, mes a mes con media mensual), categoría sugerida al escribir, cuentas personales y pagos con atajo de Wallet (tablas nuevas dinero_pagos y dinero_push).
- Comida: plan base de 2 comidas con raciones, «Comer hoy», Recetas con ficha de ingredientes y pasos, lista de la compra con marcar todo y copiar.
- Navegación: arreglada la doble carga al entrar en pestañas; los módulos perezosos descartan cargas viejas si cambias de pestaña.

## 4.4.23 a 4.5.2 (2 dic)
- Configuración: arreglado el botón Actualizar. Inicio: fila Tareas leída del calendario TAREAS, nombres cortos en Comer hoy, saludo corregido por tramos, gramática de «queda/quedan».
- Deporte: contadores diarios de flexiones, sentadillas y abdominales (en sala_settings, clave flex_AAAA-MM-DD).
- Comida > Despensa: inventario de lo comprado, recetas posibles con lo que queda, cocinar paso a paso con descuento por táper. Comer hoy empieza vacío y elige entre los tápers ya cocinados (o aleatorio).
- 4.5: versión mayor.

## 5.0.0 a 5.0.12 (2 y 3 dic)
- Estudios: la flecha de cada unidad abre los audios (podcast) con play/pausa, barra, velocidad 1x a 2x y paso automático a la siguiente parte. Simulacros hechos en verde (dorado con 100 %).
- Marca nueva: logo, favicon e iconos PWA con el kanji 整 sobre degradado azul.
- Salud > Deporte: se quita la sección Sesiones (los datos no se tocan).
- Optimizar el día: nombres de una palabra (Despertar, Cinta, Café, Tapers, Coche, Libre); de madrugada parte del despertar; ajustes de un solo día en sala_settings.opt_overrides.
- Inicio: el widget de tarea importante abre la Agenda en esa semana y resalta el evento. El botón Agenda abre siempre la semana actual.
- Agenda: arreglado redirect_uri_mismatch al reconectar Google Calendar (la página de retorno usa el dominio desde el que se entra).
- Tests (5.0.11 y 5.0.12): número variable de preguntas por unidad; la mejor nota, el verde (tema dominado) y el dorado (pleno) se calculan sobre el total real del banco y solo con intentos posteriores al reinicio (sala_settings.test_best_reset). El historial de intentos se conserva.
