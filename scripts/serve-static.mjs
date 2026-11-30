// Serves the static export in `out/` the way the production static site on
// Render does (EPIC-11 spec, section 2.11; ADR-0007): a path is its file, or
// `<path>.html`, or `<path>/index.html`; every `/join/*` path is the join page
// (`join.html`, the rewrite in the backend's `render.yaml`); anything else is
// `404.html` with status 404. The smoke set (WF3) runs against it.
// `node scripts/serve-static.mjs` after `npm run build`; PORT (default 3000)
// moves the port. Node only, so it runs the same on every OS.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

/** The join page path every `/join/*` path is rewritten to (as on Render). */
export const JOIN_REWRITE = { source: /^\/join\/.+/, destination: "/join.html" };

function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}

/**
 * The file in `root` that answers the URL path `urlPath`, and its status:
 * `{ file, status: 200 }`, or `{ file: <404.html or null>, status: 404 }`.
 */
export function resolveRequest(root, urlPath) {
  const base = resolve(root);
  let path;
  try {
    path = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  } catch {
    path = "/";
  }
  if (JOIN_REWRITE.source.test(path)) path = JOIN_REWRITE.destination;
  const target = normalize(join(base, path));
  if (target === base || target.startsWith(base + sep)) {
    for (const candidate of [target, `${target}.html`, join(target, "index.html")]) {
      if (isFile(candidate)) return { file: candidate, status: 200 };
    }
  }
  const notFound = join(base, "404.html");
  return { file: isFile(notFound) ? notFound : null, status: 404 };
}

export function createStaticServer(root) {
  return createServer((request, response) => {
    const { file, status } = resolveRequest(root, request.url ?? "/");
    if (!file) {
      response.writeHead(status, { "content-type": TYPES[".txt"] });
      response.end("Not found");
      return;
    }
    response.writeHead(status, {
      "content-type": TYPES[extname(file)] ?? "application/octet-stream",
    });
    createReadStream(file).pipe(response);
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve("out");
  if (!isFile(join(root, "index.html"))) {
    console.error("out/index.html is missing: run `npm run build` first.");
    process.exit(1);
  }
  const port = Number(process.env.PORT || 3000);
  createStaticServer(root).listen(port, "127.0.0.1", () => {
    console.log(`Serving out/ on http://localhost:${port}`);
  });
}
