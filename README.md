# Control de OPs con QR

Pantallas del registro de producción por orden de producción (OP).

- `index.html`: pantalla del operario. El QR de cada OP abre `index.html?op=NNNNNN`.
- `imprimir.html`: hojas de OP con QR para imprimir (pide la clave de administrador).
- `api.js`: conexión con la hoja de Google (app web de Apps Script).

Los datos no están en este repositorio: viven en una hoja de Google privada.
Estos archivos se generan con `generar_web.py` a partir de las pantallas de Apps Script; no se editan a mano.
