# Verificación independiente · trato de usted (segunda pasada) y nota de Brunhes-Matuyama

- **Verificador:** Datador (agente independiente; solo ve el diff y las fuentes).
- **Objeto:** commit `172ad60` de la rama `fix/brunhes-heinrich-usted`.
- **Fecha:** 07-12-2026.
- **Fuente consultada:** https://stratigraphy.org/gssps/chibanian (Suganuma et al., 2021, *Episodes*, 44(3), 317-347).

## Método

Revisión de `git show HEAD --word-diff=plain` (154 sustituciones en 13 archivos), `node --check` de los 11 `.js` modificados, rastreo de restos de tuteo en 131 archivos (`atlas/`, `atlas/recorrido/`, `dea/`) y carga con Playwright de 12 vistas del atlas, la entrada DEA y tres páginas del recorrido.

## Veredicto

- 39 cambios revisados: 30 confirmados, 8 confirmados con observaciones y 1 erróneo.
- **R1 (bloqueante).** `002-script.js:9072`: «base de consulta libre» se había convertido en «base de consulte libre» (sustantivo tomado por imperativo).
- **R2.** Restos de tuteo en componentes ya tocados por el commit: fichas por niveles, ticket de salida, constructor, laboratorio de mapas, analogías de primatología, guía de lectura por especie y portada de `atlas/index.html`; además `021-…special-button-repair.js:90` y `008-…m11m20-layer.js:210`.
- **R3.** Restos menores en mensajes técnicos (`002-script.js:10280`, `068-…search-sa-final-repair.js:151`, `recorrido/cronologia.html:218`).
- **R4.** Casos dudosos de lectura descriptiva (`cue`, `evidence`, `risk`): no se cuentan como restos.
- **R5.** Sin `pageerror` en las 16 páginas; los únicos errores de consola son recursos externos inaccesibles desde el entorno de prueba.
- **TEACHING_CLASS_SEQUENCE.** La columna `student` describe en tercera persona; la celda convertida a usted discrepaba de la serie.
- **Brunhes-Matuyama.** Las tres cifras de la nota (772,9 ka; 1,1 m; 774,1 ka) coinciden con la ICS. Observaciones: falta la incertidumbre de ± 5,0 ka del GSSP, y el inciso «1,1 m por encima» puede leerse como si calificara a la edad.
- **Fuera de alcance.** `002-script.js:19786` sitúa TD6 «justo en la inversión»; en la bibliografía de Gran Dolina la inversión suele situarse por encima de TD6. Pendiente de revisión experta.

## Límites

La búsqueda combina patrones y lectura de contexto; puede no detectar imperativos homógrafos a mitad de oración. No se revisaron a fondo `datos.js` ni los JSON del recorrido. La fuente de la ICS se consultó mediante un resumen automático de la página. El informe no sustituye a la revisión experta ni al piloto con alumnado.

## Respuesta del Excavador

- R1: restituido «base de consulta libre».
- R2 y R3: convertidos todos los restos señalados (34 literales en 7 archivos), con «Pregunte», «Incluya», «No infiera», «No sobrerrepresente», «No convierta», «Añada… active», «Convierta el mapa…», «Sitúe / Interprete / Relacione», «Parta de…», «Distinga…», «Explique…», «Revise…», «Verifique…».
- TEACHING_CLASS_SEQUENCE: la celda vuelve a tercera persona («Explora…; selecciona…»), como el resto de la columna.
- Brunhes-Matuyama: «…de 772,9 ka y se sitúa 1,1 m por encima del GSSP del Chibaniense (774,1 ± 5,0 ka)…».
- Nuevo rastreo de formas de tú: solo quedan descripciones en tercera persona («Incluye formas muy discutidas…», criterios de evaluación).
- Comprobaciones: `verificar_repo.py` 91/91, construcción, publicación, reproducción PB-01 y 101 pruebas, correctas; Playwright sin `pageerror` en itinerarios, clima, constructor y mapa.
- TD6 (l. 19786): no se toca sin revisión experta.
