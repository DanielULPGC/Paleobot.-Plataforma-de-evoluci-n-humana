# Aviso de vigencia en la cronología y las fichas · 27-12-2026

**Qué cambia.** La línea del tiempo y el índice de fichas del recorrido muestran un aviso con la fecha en que se revisaron los registros. La nota de cada ficha (atlas, recorrido, curso y consulta en texto) añade que una datación posterior puede cambiar el dato.

**Fecha única.** El aviso toma la fecha de `FECHA_REVISION_CRONOLOGIA`, en `src/entrada_ligera/build.py` (10-12-2026, revisión uno a uno de los 50 registros). Al repetir esa revisión basta con cambiarla ahí y regenerar. Algunas entradas se han corregido después; la fecha no se adelanta porque no se han vuelto a revisar todas.

**Refuerzo.** Pasados doce meses, el aviso y la nota dicen cuántos han transcurrido. La consulta en texto es estática y solo muestra la fecha.

**Límite.** El aviso no busca novedades ni indica qué fecha ha cambiado.

No se modifica ningún dato científico, por lo que no ha pasado por el verificador independiente.
