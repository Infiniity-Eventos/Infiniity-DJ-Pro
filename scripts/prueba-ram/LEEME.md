# Prueba de RAM al cargar canciones

Reproduce la fuga de memoria del evento (0.4.71) con el mismo motor de la app
(WebKitGTK 4.1), sin abrir la app: carga 40 canciones de 4 minutos en un deck,
cada una suena un momento, y mide la RAM del proceso de WebKit.

`prueba.html` copia lo que hace `src/audio/AudioEngine.ts` al parar y cargar:
- `modo=vieja`: como estaba (la fuente que ya sonó se queda con la canción).
- `modo=nueva`: como quedó (`soltarFuente()` y `d.buffer = null` antes de decodificar).

```bash
python3 scripts/prueba-ram/correr.py nueva "$PWD/scripts/prueba-ram/prueba.html" 140
```

Resultado del 14/12/2026 (RAM al inicio → tras 40 canciones → 20 s después):
- vieja: 206 MB → 3785 MB → 3776 MB (no se libera, ~90 MB por canción)
- nueva: 206 MB → 356–493 MB → 349–392 MB

Hace falta `python3-gobject` y `webkit2gtk4.1`. Abre una ventana en blanco
mientras corre (dura ~1 minuto).
