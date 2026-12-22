/* Bộ nhớ đệm: mở lần đầu cần mạng, các lần sau mở ngay kể cả khi mạng trường chậm.
   Đổi VER mỗi lần cập nhật trang để học sinh nhận bản mới. */
const VER = "mel-v25";
const CORE = ["./", "index.html", "lab.html", "sotay.html", "kiemtra.html", "js/common.js", "js/gv.js", "js/lab-content.js", "js/lab-notes.js", "js/lab-hieu.js", "js/sotay-data.js", "js/sotay-extra.js", "js/xuong.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VER).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Cài bản mới: lấy thẳng từ máy chủ (cache: "reload"), không lấy bản cũ trong bộ nhớ trình duyệt.
// Trả bản đã lưu ngay, đồng thời tải bản mới ở nền (stale-while-revalidate).
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url), ok = url.origin === location.origin || /cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host);
  if (!ok || url.pathname.includes("/video/")) return;   // video: để trình duyệt tự tải từng đoạn
  e.respondWith(caches.open(VER).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
