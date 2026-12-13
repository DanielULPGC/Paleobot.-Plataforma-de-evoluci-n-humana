# Validación del uso docente (fase 1 de la hoja de ruta)

La compuerta «uso docente» de `scripts/verificar_publicacion.py` sigue en **NO_GO** hasta que haya evidencia con el alumnado y en dispositivos reales. Esta carpeta reúne los instrumentos y los resultados de esa fase.

| Archivo | Qué es | Estado |
|---|---|---|
| `resultados/2026-12-06_prueba_humo.md` | Prueba de humo automatizada del atlas (31 vistas, 60 funciones, escritorio y teléfono) y su comparación con la línea base | Hecha (06-12-2026) |
| `GUIA_DISPOSITIVOS.md` | Guion y hoja de registro para iPhone, Android, tableta, Firefox, proyector, lector de pantalla y teclado | Listo para aplicar |
| `PILOTO_DEA_MATERIALES.md` | Hoja de información y consentimiento, guion literal, hoja del observador, SUS, cuestionario y vaciado del piloto con el DEA | Borrador; necesita las decisiones de la titular y la validación de protección de datos |
| `VERIFICACION_INDEPENDIENTE.md` | Protocolo de verificación independiente de las PR de contenido científico o didáctico (decisión de la titular, 06-12-2026); los informes van a `resultados/` | En vigor desde la PR n.º 56 |
| `PROMPTS_SUBAGENTES.md` | Prompts de los cuatro agentes (Estratígrafo, Excavador, Datador y Prospector), con los niveles L1, L2 y L3; reconstruidos el 13-12-2026, porque el original del 12-11-2026 no se conserva | Reconstruido; pendiente de comparar con el original |

**Protocolo de referencia:** «Protocolo de piloto de usabilidad · DEA», borrador del 27-11-2026, en el proyecto de la titular.

**Cómo repetir la prueba de humo:**

```
node scripts/atlas/humo.cjs --vp escritorio --sin-terceros --nivel doctorado --salida humo.json
node scripts/atlas/humo.cjs --comparar docs/diseno/atlas/linea-base/humo_escritorio_sinterceros.json humo.json \
     --inventario docs/diseno/atlas/linea-base/02_inventario.json \
     --inestables docs/diseno/atlas/linea-base/inestables.json \
     --decisiones docs/diseno/atlas/linea-base/retiradas_por_decision.json
```

Requisitos y opciones: `scripts/atlas/README.md`.
