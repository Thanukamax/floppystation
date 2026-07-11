// FloppyStation Library — portable viewer.
// Compiled with `bun build --compile`, this embeds the gallery + boot demo
// and serves them on a random local port, then opens the default browser.
// No install, no network access, nothing written to disk.

import indexHtml from "../index.html" with { type: "text" };
import libraryHtml from "../library.html" with { type: "text" };
import bootHtml from "../boot.html" with { type: "text" };

const html = (body: string) =>
  new Response(body, { headers: { "content-type": "text/html; charset=utf-8" } });

const server = Bun.serve({
  port: 0, // any free port — avoids colliding with whatever a friend runs
  fetch(req) {
    const path = new URL(req.url).pathname;
    if (path === "/" || path === "/index.html") return html(indexHtml);
    if (path === "/library.html") return html(libraryHtml);
    if (path === "/boot.html") return html(bootHtml);
    return new Response("NO DISK", { status: 404 });
  },
});

const url = `http://localhost:${server.port}/`;

console.log(`
  ╔══════════════════════════════════════════╗
  ║   FloppyStation · GAME LIBRARY            ║
  ║   serving at ${url.padEnd(29)}║
  ║   close this window to quit               ║
  ╚══════════════════════════════════════════╝
`);

if (process.platform === "win32") {
  Bun.spawn(["cmd", "/c", "start", "", url]);
} else if (process.platform === "darwin") {
  Bun.spawn(["open", url]);
} else {
  Bun.spawn(["xdg-open", url]);
}
