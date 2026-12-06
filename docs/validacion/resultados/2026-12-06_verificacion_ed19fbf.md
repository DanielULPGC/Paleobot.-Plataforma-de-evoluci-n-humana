> Informe del **Datador** (agente verificador independiente), según el protocolo de `docs/validacion/VERIFICACION_INDEPENDIENTE.md`. El Datador recibió solo el diff del commit ed19fbf y las fuentes declaradas. El informe se reproduce sin cambios de fondo. Al final figura la respuesta del Excavador.

# Verificación independiente · commit ed19fbf (ortografía de la RAE)

## Alcance y método

- **Diff por palabras clasificado:**
  - 195 semirrayas cambiadas por guion;
  - 32 millares con U+202F;
  - 12 cifras de cuatro dígitos escritas sin punto;
  - 36 adjetivos de «Pleistoceno» en minúscula;
  - 29 puntos decimales cambiados por coma, solo en la consulta ligera;
  - 2 «Ka» cambiados por «ka»;
  - el rótulo de la escala climática;
  - `build.py` y las dos pruebas.
- **Integridad numérica:** la secuencia de dígitos de los 11 archivos publicados es idéntica antes y después del commit. Se comprobó con `tr -cd '0-9' | sha1sum`.
- **Navegador:**
  - las 50 fichas;
  - `getSpeciesTimeRange`, `getDetailTimeRange` y las barras de la cronología, comparados con el estado anterior;
  - la vista climática a 1366 y 360 px;
  - la consulta ligera, el DEA y la introducción.
- **Pruebas en una copia:**
  - 101 pruebas superadas;
  - `verificar_repo.py` sin fallos;
  - `build.py` reproducible.

## Veredicto por cambio

| Cambio | Veredicto | Evidencia y fuente |
|---|---|---|
| (a) Millares sin punto: cuatro cifras juntas; cinco o más con U+202F | CONFIRMADO CON OBSERVACIONES | El DPD, s. v. «números» (https://www.rae.es/dpd/números), no admite punto ni coma en los millares, prescribe espacio fino y, con cuatro cifras, indica que lo normal es omitirlo. Faltaban «100.000 años» (*H. sapiens*), «4.000 aminoácidos» y «3.280 m» (vista de paleoproteómica). |
| U+202F | CONFIRMADO | No deja cortar la cifra y se ve correctamente en Lexend. |
| (b) Guion en los intervalos | CONFIRMADO CON OBSERVACIONES | OLE: «El guion es el nexo conector de cualquier tipo de intervalo numérico» (https://www.rae.es/ortografía/otras-funciones). La cita correcta es cap. III, § 4.1.1.3.1, y cap. VIII, § 5. Los analizadores de fechas dan resultados idénticos en las 50 especies. Faltaban «~70–50 ka» y «CE 1–2000» / «CE 1961–1990». |
| (c) «Pleistoceno inferior/medio/superior» en minúscula | **DUDOSO** | El DPD, s. v. «mayúsculas», no pudo leerse y no se halló en la RAE ningún pronunciamiento sobre estos adjetivos. La tabla cronoestratigráfica oficial de la ICS en español (https://stratigraphy.org/ICSchart/ChronostratChart2024-12Spanish.pdf) escribe «Inferior», «Medio» y «Superior» con mayúscula, como unidades formales. |
| Formas mixtas creadas por (c) | **ERRÓNEO** (menor) | «Pleistoceno medio-Superior» (*H. rhodesiensis*) y «Pleistoceno inferior o Medio» (*H. cepranensis*). |
| (d) «800 ka — Pleistoceno medio y superior» | CONFIRMADO CON OBSERVACIONES | Mejora el rótulo anterior. Es una aproximación aceptable: la base del Chibaniense está en 774 ka. |
| (e) Consulta ligera en `build.py` | CONFIRMADO CON OBSERVACIONES | `catalog.json` y los DOI quedan intactos. No se declaró que el punto decimal pasara a coma en 29 cifras: cambia la grafía, no el valor. |
| Separadores mezclados en la ligera | **ERRÓNEO** (menor) | «entre 3.3 y 3,5 Ma» y «0.78 a 0,4 Ma». |
| «Ka» → «ka» | CONFIRMADO | — |
| (f) Las dos pruebas | CONFIRMADO | Conservan su propósito. La comprobación de que la mutación se aplica la refuerza. |

## Riesgos o regresiones

1. **Ningún valor ha cambiado.** No se han tocado decimales del código, matrices, coordenadas, SVG, DOI ni identificadores, y no hay errores de consola.
2. **Grafías distintas para la misma cifra según la vista,** por la aplicación incompleta.
3. **Lector del filtro temporal poco legible:** «Hoy-23 Ma».
4. **Búsqueda:** al buscar «100.000» ya no se encuentra el texto. Efecto menor.

## Recomendaciones

1. Completar (a) y (b) en los puntos visibles que quedan.
2. Eliminar las formas mixtas.
3. Que la titular decida sobre (c).
4. Corregir la cita del guion.
5. Declarar la coma decimal en la consulta ligera.
6. Opcional: escribir «de hoy a 23 Ma» en el lector del filtro temporal.

## Límites

- No se pudieron leer el DPD, s. v. «mayúsculas», ni el *Libro de estilo* de la RAE, ni el cap. VIII, § 5, de la OLE.
- Fuera de alcance, porque ya existían antes del commit:
  - el rótulo «Î”T EPICA» está mal codificado;
  - el evento «MPT final» aparece en 257 ka, pero su nota dice «~900 ka»;
  - la cifra y la unidad pueden quedar separadas en dos líneas.
- El Datador es otro modelo de IA. No sustituye a la revisión experta (D5) ni al piloto.

---

## Respuesta del Excavador (06-12-2026)

1. **Hecho:** quedan corregidas las cifras e intervalos pendientes:
   - «100 000 años» y «~70-50 ka» (*H. sapiens*);
   - «Más de 4000 aminoácidos» y «3280 m»;
   - «CE 1-2000» y «CE 1961-1990».
2. **Hecho:** se eliminan las formas mixtas: «Pleistoceno inferior o medio» y «medio-superior». En la consulta ligera, la coma decimal se aplica también a los intervalos con «y» o «a», así que ya no hay mezclas.
3. **Pendiente de la titular:** la mayúscula de «Pleistoceno medio». Por ahora se aplica la minúscula de forma uniforme y se le presentan los dos criterios.
4. **Hecho:** la cita pasa a ser «OLE (2010), cap. III, § 4.1.1.3.1, y cap. VIII, § 5», en `build.py`, en la procedencia y en la prueba.
5. **Declarado:** la PR recoge la coma decimal de la consulta ligera.
6. **Hecho:** el lector dice «De hoy a 23 Ma», con coma decimal en `formatTimePoint`.
7. **Anotado para otra PR:** los tres defectos anteriores señalados como fuera de alcance: «Î”T EPICA», «MPT final» y el corte entre cifra y unidad.
