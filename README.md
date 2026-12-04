# GeoPWA — Semana 13

Práctica guiada: Acceso al Dispositivo en PWA. Unidad II, Laboratorio 1.

## Ejecutar

Con Node.js instalado, abre esta carpeta en VS Code y ejecuta `npm.cmd start` (Windows) o `npm start`. Visita http://localhost:5500. También puedes usar Live Server con index.html. No requiere npm install.

## Actividades implementadas

- Estructura HTML, CSS y JavaScript, manifest e iconos PNG de 192 y 512 px.
- Botón para obtener ubicación con getCurrentPosition.
- Coordenadas, precisión estimada y hora de actualización.
- Mapa Leaflet 1.9.4 con OpenStreetMap y atribución.
- Manejo de permisos denegados, ubicación no disponible y timeout.
- Service Worker con caché de la interfaz y de Leaflet cuando esté disponible.
- Reto: watchPosition, detener seguimiento, destino al hacer clic y botón de vibración habilitado dentro de un radio de 50 m.

## Comprobación manual y evidencias pendientes

1. Abrir en localhost, permitir ubicación y capturar coordenadas y marcador.
2. Pulsar Obtener ubicación varias veces: el mapa debe actualizarse sin reinicializarse.
3. DevTools → More tools → Sensors: seleccionar ubicación personalizada. Activar seguimiento y cambiar las coordenadas; comprobar desplazamiento del marcador.
4. Detener seguimiento y comprobar el cambio de estado.
5. Elegir un destino en el mapa; acercar la ubicación simulada a menos de 50 m y probar vibración. En PC puede no existir motor de vibración.
6. Probar permiso denegado, ubicación no disponible y espera agotada. Restaurar permisos manualmente si se desea volver a probar.
7. DevTools → Application: verificar manifest, Service Worker activo y caché geopwa-semana13-v2.
8. Tras una primera visita completa y control del Service Worker, activar Offline y recargar. La interfaz debe cargar; los mosaicos nuevos del mapa requieren conexión y no se descargan para uso offline.
9. Probar instalación desde Chrome o Edge si el navegador ofrece la opción.

La precisión depende del dispositivo: una computadora puede usar ubicación de red. El radio de llegada es un ejercicio didáctico y no garantiza una posición física exacta. Las coordenadas no se guardan ni se envían a un servidor propio; el mapa solicita mosaicos de la región visible a OpenStreetMap.

## Pregunta inicial

Una PWA puede solicitar funciones como ubicación, cámara o micrófono mediante las APIs que implemente el navegador y con los permisos correspondientes. El acceso varía entre navegadores, sistemas y dispositivos. Una aplicación nativa puede usar APIs propias del sistema operativo y ofrece una integración diferente. Se debe comprobar disponibilidad antes de invocar cada API y gestionar los errores.

## Entrega

El PDF pide un miniproyecto subido en tiempo y forma, geolocalización y mapa funcionales y código limpio con manejo de permisos. No especifica plataforma ni fecha de entrega. Añadir capturas reales de las comprobaciones antes de entregar.

Referencias: https://leafletjs.com/examples-v1/quick-start/ y PDF de la práctica.

## Gu?a para entender y exponer

Consulta [GUIA-DE-ESTUDIO.md](GUIA-DE-ESTUDIO.md) para conceptos, explicaci?n de archivos, respuestas y guion de demostraci?n.

## Verificaci?n realizada

Comprobado en Chrome mediante Playwright: consulta repetida, seguimiento, detenci?n, radio de destino, solicitud de vibraci?n, errores 1/2/3 simulados, Service Worker, recarga sin conexi?n y vista m?vil. Las capturas y el resultado est?n en `evidencias/`. No se verific? vibraci?n f?sica, instalaci?n ni ubicaci?n real.
