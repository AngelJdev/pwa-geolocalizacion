# Guía de estudio: acceso al dispositivo en una PWA

## ¿De qué trata esta práctica?

Construimos una aplicación web que pide permiso para consultar la ubicación, muestra las coordenadas en un mapa y permite seguir sus cambios. También puede conservar su interfaz sin conexión y ofrece un botón de vibración al estar dentro de 50 metros de un destino elegido.

La práctica integra tres piezas: Geolocation obtiene la posición, Leaflet la representa y el manifest junto con el Service Worker aportan la base de la PWA.

## Lo que tienes que saber, en orden

1. **HTML, CSS y JavaScript.** HTML organiza botones y mapa; CSS les da presentación adaptable; JavaScript responde a acciones y llama las APIs.
2. **Qué es una PWA.** Es una aplicación web que puede ofrecer funciones como instalación y funcionamiento parcial sin conexión, según su implementación y el navegador.
3. **Qué es una API.** Es una interfaz que permite usar una función existente. `navigator.geolocation` es una API del navegador; Leaflet es una biblioteca para trabajar con mapas.
4. **Permisos y contexto seguro.** La ubicación necesita autorización y ejecución en localhost o HTTPS. Instalar la aplicación no concede permisos automáticamente.
5. **Latitud y longitud.** La latitud indica norte/sur y la longitud este/oeste, en grados. Leaflet recibe normalmente `[latitud, longitud]`.
6. **Precisión.** `accuracy` expresa una precisión estimada en metros. Una lectura no garantiza que estés exactamente en ese punto; el equipo puede estimarla mediante distintas fuentes, no solamente GPS.
7. **Una consulta y seguimiento.** `getCurrentPosition()` solicita una lectura; `watchPosition()` recibe actualizaciones y devuelve un identificador; `clearWatch(id)` termina el seguimiento. No garantiza seguimiento en segundo plano.
8. **Callbacks y eventos.** La ubicación tarda en llegar: una función recibe el resultado y otra recibe errores. Los botones usan `addEventListener('click', ...)`.
9. **Opciones de geolocalización.** `enableHighAccuracy: true` solicita mayor precisión, sin garantizarla; `timeout: 15000` limita la espera a 15 segundos; `maximumAge: 0` evita aceptar una posición previamente almacenada.
10. **Errores.** Código 1: permiso denegado; 2: posición no disponible; 3: tiempo agotado. Hay que informar y permitir volver a intentar.
11. **Mapa, mosaicos y marcador.** Leaflet controla la interacción; OpenStreetMap aporta las imágenes del mapa. El marcador señala la posición y el círculo muestra su precisión estimada. Se actualiza el mapa existente para evitar inicializarlo varias veces.
12. **Manifest.** `manifest.json` describe nombre, iconos, URL inicial, colores y modo de presentación. `standalone` solicita una ventana de aplicación cuando se instala.
13. **Service Worker y caché.** `sw.js` trabaja separado de la página. En `install` guarda los recursos, en `activate` limpia versiones antiguas de esta aplicación y en `fetch` responde con caché cuando corresponde. El DOM se manipula desde `app.js`, no desde el Service Worker.
14. **Límites sin conexión.** Tras la primera carga completa, la interfaz y Leaflet quedan guardados. Los mosaicos nuevos necesitan internet. Guardar la interfaz no garantiza obtener ubicación ni disponer de todos los mapas sin conexión.
15. **Distancia y vibración.** Se compara la distancia directa al destino con un radio de 50 m. Es una aproximación didáctica, no una ruta por calles. El botón llama `navigator.vibrate([200, 100, 200])`: vibrar, pausa y vibrar, en milisegundos. Depende del navegador y del hardware; un resultado aceptado no demuestra que haya vibración física.
16. **PWA frente a app nativa.** Una PWA usa las APIs que expone el navegador. Una app nativa usa las del sistema operativo. Ambas tienen restricciones y permisos; la disponibilidad depende de la plataforma.

## Qué hace cada archivo

| Archivo | Función |
| --- | --- |
| `index.html` | Interfaz, botones, datos y contenedor del mapa. |
| `styles.css` | Diseño, estados de botones y adaptación a móviles. |
| `app.js` | Permisos, ubicación, seguimiento, mapa, destino y vibración. |
| `manifest.json` | Datos de presentación e instalación. |
| `sw.js` | Caché y carga de recursos sin conexión. |
| `vendor/leaflet/` | Biblioteca local y su licencia. |
| `icon-192.png`, `icon-512.png` | Iconos de la aplicación. |
| `server.cjs` | Servidor local de desarrollo; no almacena coordenadas. |

## Cómo fluye el programa

Botón Obtener ubicación → comprobar contexto y soporte → solicitar permiso/posición → recibir coordenadas o error → actualizar texto, marcador y precisión → calcular distancia si hay destino.

Al iniciar seguimiento, la misma actualización se repite con cada lectura recibida. Al pulsar Detener, se cancela el identificador del seguimiento. El destino se selecciona haciendo clic o tocando el mapa.

## Respuesta a la pregunta inicial

Una PWA puede acceder a funciones del dispositivo como ubicación, cámara, micrófono o vibración cuando el navegador las implementa y se cumplen sus condiciones de seguridad y permisos. No tiene acceso ilimitado al hardware. Una aplicación nativa dispone de las APIs de su sistema operativo, también sujetas a permisos y restricciones. Por eso se debe detectar soporte y manejar errores, en vez de suponer que una función está disponible en todos los equipos.

En este proyecto se implementan ubicación y vibración. Cámara, micrófono, Bluetooth, NFC, IndexedDB y acceso al sistema de archivos se mencionan como contexto teórico, no como funciones requeridas del miniproyecto.

## Demostración para clase

1. Ejecuta `node server.cjs` en esta carpeta y abre http://localhost:5500.
2. Pulsa Obtener ubicación y permite el acceso. Explica coordenadas, precisión, hora y marcador.
3. Pulsa otra vez para mostrar que se actualiza el mapa existente.
4. Abre DevTools, busca el panel Sensors y configura una ubicación personalizada. Activa seguimiento, cambia coordenadas y observa el marcador. Detén el seguimiento.
5. Elige un destino junto al marcador. Dentro de 50 m se habilita Probar vibración al llegar. Fuera del radio vuelve a deshabilitarse.
6. Cambia el permiso del sitio a bloqueado y solicita la ubicación para mostrar el error. Restablece el permiso después. Los errores de posición y timeout pueden simularse en pruebas; no es necesario esperar que ocurran realmente.
7. En Application revisa manifest, Service Worker y caché `geopwa-semana13-v2`. Espera a que esté listo; recarga, activa Offline y vuelve a cargar. Explica por qué pueden faltar imágenes del mapa.
8. Si el navegador ofrece instalación, instálala y comprueba la apertura. La vibración física se comprueba en un dispositivo compatible.

No presentes las coordenadas simuladas como ubicación real. Las capturas de `evidencias/` documentan la ejecución automatizada. Subir el trabajo a la plataforma de tu clase requiere el destino y el acceso correspondientes.

## Preguntas para comprobar que lo entendiste

- ¿Por qué necesitas localhost o HTTPS?
- ¿Cuál es la diferencia entre consultar y seguir una posición?
- ¿Por qué debes conservar el identificador de `watchPosition()`?
- ¿Quién obtiene las coordenadas y quién dibuja el mapa?
- ¿Qué cambia si la precisión es de 500 m y el radio de llegada es de 50 m?
- ¿Por qué el manifest no basta para trabajar sin conexión?
- ¿Qué puede cargar sin internet y qué sigue necesitando red?
- ¿Por qué no todos los equipos vibran aunque el botón exista?

## Fuentes técnicas

- Geolocation, W3C: https://www.w3.org/TR/geolocation/
- Leaflet 1.9.4: https://leafletjs.com/reference-1.9.4.html
- Vibration API, W3C: https://www.w3.org/TR/vibration/

La implementación conserva Leaflet 1.9.4 para coincidir con el código de la práctica.
