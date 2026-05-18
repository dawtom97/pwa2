const OFFLINE_HTML = `
  <div>
    <h1>Brak internetu</h1>
  </div>
`

self.addEventListener("install", (event) => {
  console.log("Service Worker installed!!!!");
})

self.addEventListener("activate", (event) => {
  console.log("Service Worker activated");
})

self.addEventListener("fetch", (event) => {
  console.log("Fetch event for:", event);

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return new Response(OFFLINE_HTML, {
            headers: { "Content-Type": "text/html" }
          });
        })
    );
}
})
