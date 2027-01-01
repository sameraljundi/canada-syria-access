// Local server that matches Vercel's cleanUrls: /faq serves faq.html, and /faq.html redirects to /faq.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.argv[2] || "site";
const port = Number(process.env.PORT) || 8080;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml"
};

createServer(async (req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");
  if (pathname.endsWith(".html")) {
    res.writeHead(308, { Location: (pathname.replace(/(index)?\.html$/, "") || "/") + search }).end();
    return;
  }
  const path = normalize(decodeURIComponent(pathname));
  const file = path === "/" ? "/index.html" : extname(path) ? path : path + ".html";
  try {
    const body = await readFile(join(root, file));
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] }).end(await readFile(join(root, "404.html")));
  }
}).listen(port, "0.0.0.0", () => console.log(`Serving ${root}/ at http://localhost:${port}/`));
