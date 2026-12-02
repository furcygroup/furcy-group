/*
 * L'ancienne version du site installait un service worker qui gardait les pages en cache.
 * Ce fichier le remplace à la même adresse : il vide ces caches, se désinscrit et recharge
 * les onglets ouverts, pour que les personnes déjà venues voient bien le nouveau site.
 * Le nouveau site n'enregistre plus aucun service worker.
 */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cles = await caches.keys();
      await Promise.all(cles.map((cle) => caches.delete(cle)));
      await self.registration.unregister();
      const onglets = await self.clients.matchAll({ type: "window" });
      onglets.forEach((onglet) => onglet.navigate(onglet.url));
    })()
  );
});
