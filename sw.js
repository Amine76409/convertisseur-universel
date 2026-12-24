// Garde une copie du site pour qu'il marche sans Internet.
// À chaque nouvelle version du site, change ce numéro.
const CACHE = "convertisseur-v1";
const FICHIERS = [
  "./", "index.html", "style.css", "units.json", "icone.svg", "site.webmanifest",
  "js/unites.js",
  "js/calcul.js",
  "js/modules.js",
  "js/phrase.js",
  "js/exemples.js",
  "js/tableau.js",
  "js/chiffres.js",
  "js/explication.js",
  "js/reperes.js",
  "js/scene.js",
  "js/scenes/masse.js",
  "js/scenes/temperature.js",
  "js/scenes/volume.js",
  "js/scenes/vitesse.js",
  "js/scenes/temps.js",
  "js/scenes/defaut.js",
  "js/voyage.js",
  "js/quiz.js",
  "js/favoris.js",
  "js/partage.js",
  "js/voix.js",
  "js/installation.js",
  "script.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((noms) => Promise.all(noms.filter((n) => n !== CACHE).map((n) => caches.delete(n)))));
});

// D'abord Internet, pour avoir la dernière version. Sinon, la copie.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
