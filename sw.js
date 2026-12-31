// 인터넷 없이도 열리게 앱 파일을 받아 둔다. AI 요청과 개인 자료에는 관여하지 않는다.
const NAME = 'yunhaus-931e5efa9c8b', PARTS = 'yunhaus-pdf-parts', CORE = ["./","apple-touch-icon.png","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/__vite-browser-external-CdF4hQzC.js","assets/ai-BlZ5NBty.js","assets/ai-BvPpVV0b.js","assets/annotate-CIw6sbY3.js","assets/app-O_9NXgEq.js","assets/chat-C_qYMOL6.js","assets/cite-BzlFBamq.js","assets/context-0RV_ZPT8.js","assets/cursor-editorTextHighlight-kG3uUOwL.svg","assets/deck-B_goc51t.js","assets/error-ZsWT1XDW.js","assets/index-ByaiF_hK.js","assets/index-DDCKC257.css","assets/marks-B15g2gh8.js","assets/math-4_0FrXnZ.js","assets/math-Dk0RvLCV.css","assets/node.browser-CxablPVM.js","assets/node.browser-DEYPkB9u.js","assets/node.browser-xeDuzJSh.js","assets/openai-B10DqD5-.js","assets/output-DPuvAYhl.js","assets/pptx-BXNMmGt0.js","assets/preload-helper-Tajvzt7p.js","assets/providers-DXlCSGgY.js","assets/refs-Ccp_eVH_.js","assets/refs-QvGiUtcu.js","assets/rolldown-runtime-9C0vUP4u.js","assets/sdk-DTh2Mp1l.js","assets/slides-Ddim5IJ1.js","assets/state-FO5HvWg4.js","assets/sync-interval-DiyrZbbO.js","assets/ui-D3a5_kIk.js","assets/viewer-BR9tbXL8.js","assets/viewer-Df11vp8p.css","assets/viewer-vyXrWX__.js","assets/web-C_n8Oh0S.js","icon-192.png","icon-512.png","icon-maskable.png","icon.svg","manifest.webmanifest","pdfjs/build/pdf.worker.min.mjs"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(NAME).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('yunhaus-') && k !== NAME && k !== PARTS).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', (e) => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const hit = await caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok && u.pathname.includes('/pdfjs/')) (await caches.open(PARTS)).put(e.request, r.clone());
    return r;
  })());
});
