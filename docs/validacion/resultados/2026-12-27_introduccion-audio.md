# Voz de la introducción · 27/12/2026

La titular avisó: «no se oye en el móvil». La narración usaba la síntesis de voz del navegador, que en muchos teléfonos falta o no responde. No se ha identificado la causa concreta en su dispositivo.

## Solución

- La narración es ahora `atlas/recorrido/audio/introduccion.mp3` (106 s, 0,85 MB, SHA-256 `fca7819febc8e349707d890a66ab81b0db946afddffed6b89f5c921fe3bb53d4`), y marca el paso de las escenas. La introducción dura 1:46.
- El guion no cambia. Si el audio no se carga, el vídeo sigue con subtítulos y lo dice.
- Voz sintética, generada con [Piper](https://github.com/OHF-Voice/piper1-gpl) y el modelo `es_ES-davefx-medium`, cuya ficha declara datos CC0 y un ajuste a partir de la voz inglesa «lessac». Se indica en la página.
- Para la locución se escribieron con grafía fonética los nombres latinos, «ADN» y «1,9».

## Comprobaciones

- Inteligibilidad: un reconocedor de voz (Whisper small) transcribe las 17 frases con una coincidencia de entre el 98 y el 100 %.
- Chromium en modo teléfono: reproducir, pausar, saltar, silenciar, terminar y repetir; y sin el archivo de audio.

## Límites

- Nadie ha escuchado todavía la grabación: la entonación debe valorarla la titular.
- No se ha probado en un teléfono real ni en Safari.
- Si se cambia el guion, hay que volver a grabar el audio y actualizar `FIN` en la página.
- Sin verificación independiente: no cambia el contenido.
