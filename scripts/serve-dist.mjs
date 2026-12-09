// Servidor estático que resuelve rutas como Azure SWA con trailingSlash "never":
// /x → dist/x/index.html; lo inexistente → dist/404.html con HTTP 404.
// `vite preview` no sirve: devuelve la portada para /x y 200 para cualquier ruta.
// Uso: node scripts/serve-dist.mjs [carpeta] [puerto]   (por defecto dist y 4173)
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".json": "application/json", ".xml": "text/xml", ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json", ".txt": "text/plain",
};

export function serveDist(dir = "dist", port = 0) {
  const root = resolve(dir);
  const server = createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = [join(root, path), join(root, path, "index.html")]
      .find((candidate) => candidate.startsWith(root + sep) && existsSync(candidate) && statSync(candidate).isFile());
    const target = file ?? join(root, "404.html");
    response.writeHead(file ? 200 : 404, { "content-type": TYPES[extname(target)] ?? "application/octet-stream" });
    // Si el archivo desaparece (p. ej. un rebuild en curso), se corta la respuesta sin tumbar el servidor.
    createReadStream(target).on("error", () => response.destroy()).pipe(response);
  });
  return new Promise((done) => server.listen(port, "127.0.0.1", () =>
    done({ url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { url } = await serveDist(process.argv[2] ?? "dist", Number(process.argv[3] ?? 4173));
  process.stdout.write(`Sirviendo como Azure SWA en ${url}\n`);
}
