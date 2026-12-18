// Inventor's Workshop offline worker (made by scripts/make-sw.mjs). Version cb6df5206323.
const VERSION = "iw-cb6df5206323";
const FILES = ["./","./assets/fredoka-hebrew-400-normal-CT3eDt6U.woff2","./assets/fredoka-hebrew-400-normal-S03uWvSu.woff","./assets/fredoka-hebrew-600-normal-BiVDObXj.woff","./assets/fredoka-hebrew-600-normal-CTBxhdlE.woff2","./assets/fredoka-latin-400-normal-17JuUzdy.woff2","./assets/fredoka-latin-400-normal-DbXSrOeS.woff","./assets/fredoka-latin-600-normal-C4zohCW5.woff2","./assets/fredoka-latin-600-normal-CcrEjrB4.woff","./assets/index-BUkq-GK-.css","./assets/index-C3cdjNpW.js","./assets/ort-wasm-simd-threaded-qh98TCA_.wasm","./assets/ort.wasm.bundle.min-Dxs9dGx1.js","./assets/piper-o91UDS6e-B38A6Qtd.js","./assets/rolldown-runtime-C_GRQDe_.js","./assets/voiceWorker-OVvae38Y.js","./blockly-media/1x1.gif","./blockly-media/click.mp3","./blockly-media/delete-icon.svg","./blockly-media/delete.mp3","./blockly-media/disconnect.mp3","./blockly-media/drop.mp3","./blockly-media/dropdown-arrow.svg","./blockly-media/foldout-icon.svg","./blockly-media/handclosed.cur","./blockly-media/handdelete.cur","./blockly-media/handopen.cur","./blockly-media/pilcrow.png","./blockly-media/quote0.png","./blockly-media/quote1.png","./blockly-media/resize-handle.svg","./blockly-media/sprites.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.mjs","./ort/ort-wasm-simd-threaded.wasm","./piper/piper_phonemize.data","./piper/piper_phonemize.wasm","./sounds/cat.ogg","./sounds/chick.ogg","./sounds/cow.ogg","./sounds/dog.ogg","./sounds/lion.ogg","./sounds/mouse.ogg","./voices/en_US-hfc_female-medium.onnx","./voices/en_US-hfc_female-medium.onnx.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("iw-") && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "update-now") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === "navigate" ? await cache.match("./", { ignoreSearch: true }) : undefined);
    return hit || fetch(req);
  })());
});
