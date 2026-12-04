'use strict';
const $ = (id) => document.getElementById(id);
const options = { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 };
let map, marker, accuracyCircle, destinationMarker, destination, lastPosition, watchId = null;
const status = (message, error = false) => { $('estado').textContent = message; $('estado').classList.toggle('error', error); };
function initMap() {
  if (!window.L) { $('map-status').textContent = 'No se pudo cargar Leaflet. Conéctate a internet y recarga.'; return; }
  map = L.map('mapa').setView([20.276, -97.961], 13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
  $('map-status').textContent = 'Vista inicial: Xicotepec · Haz clic para elegir un destino';
  map.on('click', ({ latlng }) => {
    destination = latlng;
    if (destinationMarker) destinationMarker.setLatLng(latlng);
    else destinationMarker = L.marker(latlng, { icon: L.divIcon({ className: 'pin destination-pin', iconSize: [20, 20] }) }).addTo(map);
    destinationMarker.bindPopup('Tu destino').openPopup();
    updateDestination();
  });
}
function supported() {
  if (!window.isSecureContext) { status('La ubicación requiere localhost o HTTPS.', true); return false; }
  if (!('geolocation' in navigator)) { status('Este navegador no ofrece geolocalización.', true); return false; }
  return true;
}
function showPosition(position) {
  const { latitude, longitude, accuracy } = position.coords;
  lastPosition = { latitude, longitude, accuracy };
  $('latitud').textContent = latitude.toFixed(6);
  $('longitud').textContent = longitude.toFixed(6);
  $('precision').textContent = `± ${Math.round(accuracy)} m`;
  $('hora').textContent = new Date(position.timestamp).toLocaleTimeString('es-MX');
  if (map) {
    const point = [latitude, longitude];
    if (marker) { marker.setLatLng(point); accuracyCircle.setLatLng(point).setRadius(accuracy); }
    else {
      marker = L.marker(point, { icon: L.divIcon({ className: 'pin', iconSize: [20, 20] }) }).addTo(map).bindPopup('Ubicación actual');
      accuracyCircle = L.circle(point, { radius: accuracy, color: '#0d9488', weight: 1, fillOpacity: .08 }).addTo(map);
    }
    map.setView(point, 16);
    $('btn-centrar').disabled = false;
    $('map-status').textContent = 'Posición actualizada · El círculo indica la precisión estimada';
  }
  $('btn-ubicar').disabled = false;
  status(watchId === null ? 'Ubicación obtenida correctamente.' : 'Seguimiento activo. Tu posición se actualiza al moverte.');
  updateDestination();
}
function showError(error) {
  const messages = { 1: 'Permiso denegado. Permite la ubicación en el navegador para volver a intentar.', 2: 'Ubicación no disponible. Comprueba la ubicación del dispositivo y tu conexión.', 3: 'Se agotaron los 15 segundos de espera. Intenta nuevamente.' };
  status(messages[error.code] || 'No fue posible obtener la ubicación.', true);
  $('btn-ubicar').disabled = false;
  if (error.code === 1 && watchId !== null) stopWatching(false);
}
function stopWatching(notify = true) {
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  $('btn-seguir').disabled = false; $('btn-detener').disabled = true;
  $('modo').textContent = 'Sin seguimiento';
  if (notify) status('Seguimiento detenido. Puedes volver a iniciarlo.');
}
function updateDestination() {
  $('btn-vibrar').disabled = true;
  if (!destination) return;
  const coordinates = `${destination.lat.toFixed(5)}, ${destination.lng.toFixed(5)}`;
  if (!lastPosition || !map) { $('destino').textContent = `Destino: ${coordinates}. Obtén tu ubicación para calcular la distancia.`; return; }
  const distance = map.distance([lastPosition.latitude, lastPosition.longitude], destination);
  const arrived = distance <= 50;
  $('destino').textContent = arrived ? `Llegaste al radio del destino (${Math.round(distance)} m). Puedes probar la vibración.` : `Destino a ${distance >= 1000 ? (distance / 1000).toFixed(2) + ' km' : Math.round(distance) + ' m'} · ${coordinates}`;
  $('btn-vibrar').disabled = !arrived;
}
$('btn-ubicar').addEventListener('click', () => {
  if (!supported()) return;
  status('Solicitando tu ubicación…'); $('btn-ubicar').disabled = true;
  navigator.geolocation.getCurrentPosition(showPosition, showError, options);
});
$('btn-seguir').addEventListener('click', () => {
  if (!supported() || watchId !== null) return;
  status('Iniciando seguimiento…');
  watchId = navigator.geolocation.watchPosition(showPosition, showError, options);
  $('btn-seguir').disabled = true; $('btn-detener').disabled = false;
  $('modo').textContent = 'Seguimiento activo';
});
$('btn-detener').addEventListener('click', () => stopWatching());
$('btn-centrar').addEventListener('click', () => { if (map && lastPosition) map.setView([lastPosition.latitude, lastPosition.longitude], 16); });
$('btn-vibrar').addEventListener('click', () => {
  if (!('vibrate' in navigator)) { status('La vibración no está disponible en este navegador o dispositivo.'); return; }
  const accepted = navigator.vibrate([200, 100, 200]);
  status(accepted ? 'Patrón de vibración solicitado al dispositivo.' : 'El navegador no pudo activar la vibración.');
});
function connectionChanged() { $('conexion').textContent = navigator.onLine ? 'En línea' : 'Sin conexión'; }
window.addEventListener('online', connectionChanged); window.addEventListener('offline', connectionChanged);
// Restablece tambi?n la interfaz si el navegador restaura la p?gina desde su historial.
window.addEventListener('pagehide', () => stopWatching(false));
connectionChanged(); initMap();
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => { $('pwa-status').textContent = 'Service Worker listo · Interfaz disponible sin conexión después de la primera carga.'; }).catch(() => { $('pwa-status').textContent = 'No fue posible registrar el Service Worker. Comprueba localhost o HTTPS.'; });
} else $('pwa-status').textContent = 'Service Worker no disponible: usa localhost o HTTPS.';
