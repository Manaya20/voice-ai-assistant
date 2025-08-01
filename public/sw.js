importScripts('https://storage.googleapis.com/workbox-cdn/releases/8.4.1/workbox-sw.js');

workbox.setConfig({ debug: false });

workbox.precaching.precacheAndRoute([
  { url: '/', revision: null },
  { url: '/manifest.json', revision: null },
  { url: '/whisper/whisper.wasm', revision: null },
  { url: '/tts/model.pth', revision: null },
  { url: '/tts/config.json', revision: null }
]);

workbox.routing.registerRoute(
  ({ request }) => request.destination === 'document' ||
                   request.destination === 'script' ||
                   request.destination === 'style',
  new workbox.strategies.NetworkFirst()
);
