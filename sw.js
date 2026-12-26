// erzeugt von app/offline.ts
const FILES = {"assets/index-BqwIp32N.js":"36cc35bed82f","icon-180.png":"3079db387f26","icon-192.png":"962454364813","icon-512.png":"cd30e2854453","index.html":"2ca502fcf242","manifest.webmanifest":"5ff20bdf977e","models/bike.glb":"4a12d9fb8b63","models/extras.glb":"10c57afb5209","models/extras.json":"cf33f523ca34","models/gardens.json":"8b03564b090d","models/height.bin":"c9c7f15b646d","models/house.glb":"4f9d06d79566","models/kid.glb":"92c6caee1eb5","models/props.glb":"2e52bc2bd2e5","models/scene.json":"d490fd133d80","models/school.glb":"dc72a84efbca","models/scooter.glb":"087fc0405842","models/street.glb":"eef453ab45a4","models/streets.json":"3fb577ec3127","models/tex/detail.png":"5a418d3b282a","models/tex/facade.jpg":"41021be8ec0d","models/tex/facade_low.jpg":"b1c635b1becb","models/tex/foliage_low.png":"682ee5bedca7","models/tex/grass.png":"f7d57eb0569c","models/tex/terrain_0_0.jpg":"6429724645c6","models/tex/terrain_0_0_low.jpg":"e7b1fdadcdac","models/tex/terrain_0_1.jpg":"f360b5261e17","models/tex/terrain_0_1_low.jpg":"4d948644ad96","models/tex/terrain_1_0.jpg":"bd11f45e7d04","models/tex/terrain_1_0_low.jpg":"5dd83727a9c6","models/tex/terrain_1_1.jpg":"ba643c93b594","models/tex/terrain_1_1_low.jpg":"63691efb33fb","models/tex/terrain_2_0.jpg":"64fa837cdf0c","models/tex/terrain_2_0_low.jpg":"08e0d0ff6879","models/tex/terrain_2_1.jpg":"7a0ce9feb66d","models/tex/terrain_2_1_low.jpg":"0c27fb2b0a16","models/tex/terrain_3_0.jpg":"2373d7300b8b","models/tex/terrain_3_0_low.jpg":"6a9f6386eb8e","models/tex/terrain_3_1.jpg":"c0ae80e9aa7f","models/tex/terrain_3_1_low.jpg":"ec686fb86013","models/trees.bin":"948c5e430d16","models/trees.glb":"b7c92b630531","models/world.bin":"b0771699d0f9","models/world.gltf":"74f70bf21847"}, NAME = 'schulweg-' + '3d50fe5f5031'
const key = f => new URL(f, registration.scope).href, tag = f => key(f) + '?v=' + FILES[f]
addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME), todo = Object.keys(FILES)
  // Unveraendertes aus der vorigen Fassung uebernehmen, nur Neues laden; hoechstens 4 gleichzeitig
  const one = async () => { for (let f; (f = todo.shift()) !== undefined;) { if (await c.match(tag(f))) continue; let r = await caches.match(tag(f)); if (!r) { r = await fetch(key(f), { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ': ' + r.status) } await c.put(tag(f), r) } }
  await Promise.all([one(), one(), one(), one()])
})()))
addEventListener('activate', e => e.waitUntil((async () => { for (const n of await caches.keys()) if (n.startsWith('schulweg-') && n !== NAME) await caches.delete(n); await clients.claim() })()))
addEventListener('message', e => { if (e.data === 'neu') skipWaiting() })
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return
  let f = decodeURIComponent(new URL(e.request.url).pathname).slice(new URL(registration.scope).pathname.length); if (f === '') f = 'index.html'
  if (!(f in FILES)) return
  e.respondWith((async () => (await (await caches.open(NAME)).match(tag(f))) ?? fetch(e.request))())
})
