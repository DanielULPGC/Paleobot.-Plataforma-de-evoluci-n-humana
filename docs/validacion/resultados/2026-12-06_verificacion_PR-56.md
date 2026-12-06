> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El agente recibió solo el diff del commit 2620b1c y las fuentes declaradas; no vio el razonamiento del autor. Se reproduce sin cambios de fondo. Al final figura la respuesta del autor.

# Verificación independiente · PR n.º 56

**Alcance y método**

- **Qué se revisó.** El commit `2620b1c`, solo en `atlas/`, `src/` y `ligera/`. Se excluyeron `*.snapshot`, `provenance/` y `docs/historial/`.
- **Diferencias.** Se compararon palabra a palabra en todos los archivos de contenido.
- **Comprobaciones de lectura.**
  - `node --check` en los cinco JS modificados y validación JSON de `taxones.json`.
  - `python3 scripts/verificar_repo.py`: 91 pruebas superadas y ninguna fallida.
  - Reconstrucción de la consulta ligera en una carpeta temporal: el resultado es idéntico al publicado.
- **Pruebas en el navegador con Playwright.**
  - Se abrieron las 51 fichas del atlas en nivel «doctorado». Para cada una se compararon las cifras del texto visible con las que daba el `ficha.js` anterior, cargado mediante interceptación.
  - Se abrió `recorrido/ficha.html` con siete taxones.
- **Fuentes externas consultadas:**
  - Haile-Selassie, Suwa y White (2004).
  - Dirks et al. (2017).
  - Carta Cronoestratigráfica Internacional v2024/12.
- **No se pudo consultar el DLE:** el proxy devolvió un error 403.

## Veredicto por cambio

| Id. | Cambio | Veredicto | Evidencia y fuente |
|---|---|---|---|
| C1 (CI-1) | *A. kadabba*: de subespecie a especie (`002-script.js`, `build.py`, `ligera/index.html`). | CONFIRMADO | Haile-Selassie, Y., Suwa, G. y White, T. D. (2004). *Science, 303*(5663), 1503-1505. https://doi.org/10.1126/science.1092978 (datos bibliográficos en el repositorio de la ASU). La nota de prensa de Berkeley (2004) recoge el nombre de 2001, *A. ramidus kadabba*, y la elevación a especie. La descripción de 2001 es Haile-Selassie (2001), *Nature*, https://doi.org/10.1038/35084063. La corrección en `build.py` aborta si el texto original desaparece. |
| C2 (CI-2) | *H. naledi*: de «Pleistoceno tardío» a «final del Pleistoceno Medio» (`datos.js`). | CONFIRMADO CON OBSERVACIONES | Dirks et al. (2017), *eLife, 6*, e24231, https://doi.org/10.7554/eLife.24231: entre 236 y 335 ka. Según la ICS v2024/12, el Chibaniense va de 0,774 a 0,129 Ma. «Final» simplifica: 236 ka queda a unos 107 ka del límite. `atlas/data/taxones.json` (l. 457) conserva «Pleistoceno tardío». |
| C3 (CI-3) | Nota de la ficha: «Rango aproximado y revisable» (`ficha.html`). | DUDOSO | La nota anterior era errónea para los rangos en ka. Pero los rangos en Ma quedan **sin unidad**, porque `fmt()` solo añade «ka»: aparecen «5,8 a 5,2» (*A. kadabba*) y «23,0 a 14,0» (*Proconsul*). |
| C4 (CI-4) | «Ma» deja de aparecer como «MA» en el mapa (`paleta.css` y `pt-badge-unidad`). | CONFIRMADO | El símbolo es «Ma». La regla nueva es más específica que la de `001-style.css` (l. 550) y ninguna regla con `!important` compite con ella. |
| C5 (CI-5) | Códigos traducidos en la consulta ligera (`build.py`). | CONFIRMADO | 22 «espécimen», 18 «taxón», 9 «población», 1 «linaje»; 2 «directa», 30 «indirecta», 18 «mixta». Si llega un código desconocido, se muestra el original. |
| C6 (CI-7) | De «táxon/táxones» a «taxón/taxones». | CONFIRMADO CON OBSERVACIONES | «Táxon» en singular es incorrecto. «Táxones» es el plural regular de la variante «taxon», así que el cambio unifica más que corrige. No toca ningún identificador. Queda «táxones» en `atlas/recorrido/BIBLIOGRAFIA.md` (l. 104). |
| C7 (CI-8) | De «homínino» a «hominino». | CONFIRMADO CON OBSERVACIONES | Unifica la grafía mayoritaria; es un criterio terminológico, porque no se pudo comprobar en el DLE. El reemplazo en `prosa()` es seguro. Defecto previo: el glosario dice que «hominino» se escribe «en cursiva cuando forma parte de una taxonomía formal», y es inexacto, porque ni «hominino» ni *Hominini* van en cursiva. |
| C8 (CI-9) | Coma decimal con `TreeWalker` en `#main-content` y en el panel de la ficha (`95-sistema/ficha.js`). | **ERRÓNEO** (introduce regresiones) | En todo nodo de texto que contenga «Ma», «ka» o «°», el cambio sustituye **todos** los puntos entre dígitos, incluidos los separadores de millares: «1.550 fragmentos» pasa a «1,550», «3.280 m» a «3,280 m», y «100.000», «67.000» y «5.000 años» a «100,000», «67,000» y «5,000». También altera títulos de referencias en inglés, porque la exclusión `.references` no coincide con la clase real `.references-list`. Ejemplos: «a 3.67 Ma *Australopithecus prometheus* skeleton» y «dated to 1.85-1.78 Ma». Los DOI y la lectura del DOM no se ven afectados. |
| C9 (DI-5) | «Dificultad media-alta» (`002-script.js`). | CONFIRMADO CON OBSERVACIONES | Mejora didáctica. Según la OLE (2010), el primer elemento del compuesto con guion queda invariable («medio-alta»); la regla no se comprobó en la fuente. |
| C10 (VI-1) | Título de la ficha con el nombre completo en cursiva (`ficha.html`). | CONFIRMADO CON OBSERVACIONES | Correcto según el CINZ. Pero la cursiva abarca toda la cadena, también en *Homo sp. (Penghu 1)*, *H. sapiens (Jebel Irhoud)* y *H. sapiens (Omo I)*; «sp.» y los paréntesis deben ir en redonda. La regla CSS `.binomial` queda huérfana. |

## Riesgos o regresiones detectados

1. **Cifras falseadas en las fichas (C8). Gravedad alta.**
2. **Títulos de publicaciones alterados (C8).** Afecta a la trazabilidad bibliográfica.
3. **Rangos en Ma sin unidad en `recorrido/ficha.html` (C3).**
4. **Incoherencia entre `taxones.json` y `datos.js` en *H. naledi* (C2).**
5. **Cursiva en elementos que no son nombres científicos (C10).**
6. **El `TreeWalker` recorre todo `#main-content` en cada repintado.**

## Recomendaciones

1. Convertir solo la cifra pegada a la unidad, por ejemplo con `/(\d)\.(\d+)(?=\s*(?:Ma|ka|°))/g`. Excluir también `.references-list` y `.debate-ref-list`. Volver a probar con *naledi*, los denisovanos, *anamensis*, *luzonensis*, *neanderthalensis*, *prometheus* y *georgicus*.
2. Hacer que `fmt()` devuelva la unidad también para Ma.
3. Igualar `taxones.json` con `datos.js` en *naledi*. Opcional: escribir «tramo final» o «segunda mitad» del Pleistoceno Medio.
4. Poner en cursiva solo el nombre científico: «sp.» y los paréntesis, en redonda.
5. Opcional: corregir «táxones» en `BIBLIOGRAFIA.md` y la frase sobre la cursiva en la entrada «Hominino» del glosario.

## Límites

- **DLE no consultado** por un error 403. La valoración de «taxón», «hominino» y «media-alta» se apoya en las reglas generales de la *Ortografía* y la *Gramática*.
- **Fuentes leídas en parte:**
  - De Haile-Selassie et al. (2004) no se leyó el resumen completo.
  - De Dirks et al. (2017) se consultó la versión de PMC.
- **Alcance de la comparación numérica:** las 51 fichas en nivel «doctorado» y la vista inicial de `#main-content`. No se recorrieron una por una las vistas del mapa y de la filogenia.
- **Sin pruebas con lector de pantalla ni en Moodle.**

---

## Respuesta del Excavador (06-12-2026)

Se aceptan todas las recomendaciones. Las correcciones van en la PR siguiente, que vuelve a pasar por verificación independiente:

1. **C8 · coma decimal.**
   - La coma solo sustituye al punto en la cifra unida a la unidad, o en un intervalo que termina en la unidad. Los separadores de millares no se tocan.
   - Quedan excluidas las listas de referencias (`.references-list`, `.debate-ref-list`) y los textos en otro idioma.
2. **C3 · unidad en Ma.** `fmt()` añade «Ma».
3. **C2 · *H. naledi*.** La nota pasa a «hasta la segunda mitad del Pleistoceno Medio» en `datos.js` y en `taxones.json`.
4. **C10 · cursiva del título.** Solo el nombre científico va en cursiva; «sp.» y los paréntesis, en redonda.
5. **C6 y C7.**
   - «Taxones» en `BIBLIOGRAFIA.md`.
   - El glosario dice ahora que ni «hominino» ni *Hominini* van en cursiva. En la nomenclatura zoológica, la cursiva queda reservada al género y la especie.
6. **C9.** «Dificultad media-alta» se mantiene, por uso extendido. Queda anotada la observación.
