# Imagen de vista previa

`og-servicios.png` y `og-services.png` salen de `tests/og.html`, capturado con Chrome sin
ventana a 1200x630. La versión en inglés se pide con `?en` al final de la dirección:

    chrome --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --virtual-time-budget=5000 --screenshot=og-servicios.png file:///<ruta>/tests/og.html
    chrome ... --screenshot=og-services.png "file:///<ruta>/tests/og.html?en"
