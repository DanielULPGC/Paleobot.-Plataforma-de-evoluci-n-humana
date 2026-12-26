# «Yacimientos» y «Recursos» plegados · 26-12-2026

Segunda parte de la reorganización de las vistas largas. Alto real a 390 px (sin la estimación de `content-visibility`):

| Vista | Antes | Después |
|---|---|---|
| Yacimientos | 27 138 px (unas 32 pantallas) | 5113 px (unas 6) |
| Recursos | 18 836 px (unas 22) | 1283 px (unas 1,5) |

**Yacimientos.** Cada una de las 41 fichas muestra nombre, lugar y fechas; el resto se abre al pulsarla. Si una búsqueda deja una sola ficha, se abre.

**Corrección de rigor.** La fecha de cada ficha se calculaba con el intervalo completo de sus especies y se leía como edad del yacimiento (Omo Kibish: «315 ka-0 ka»; Valle de Neander: «430 ka-40 ka»). Ahora se rotula «Su especie» o «Sus especies» y un aviso lo explica. Se corrigen el redondeo de *Proconsul* («23 Ma» frente a 22,5 en su ficha) y «0 ka». **Pendiente:** no hay fechas propias de los yacimientos; habría que buscarlas y citarlas una a una.

**Recursos.** Un desplegable por tipo; los propios primero y la hemeroteca externa al final. En teléfono, las etiquetas de los enlaces tapaban el texto: pasan debajo. Tres tildes corregidas en la hemeroteca y concordancia de «1 enlace».

**Comprobado** en Chromium a 320, 390 y 1280 px: no se pierden palabras, sin desplazamiento horizontal, la búsqueda funciona y las especies abren su ficha.

**Sin probar:** teléfono físico, Safari, Firefox, lectores de pantalla y Moodle. Sin verificación del Datador: no se añaden datos.
