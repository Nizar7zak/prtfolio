// Run from studio after copying the Vite game build into public/arcade.
// An optional second argument selects a different dist directory for testing.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import {
  dirname,
  extname,
  isAbsolute,
  relative,
  resolve,
  sep,
} from "node:path";

const output = resolve(process.argv[2] || "Nezar-Arcade.html");
const dist = resolve(process.argv[3] || "public/arcade");
const mime = {
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".hdr": "application/hdr", // Drei detects the HDR loader from this MIME type.
  ".exr": "application/exr",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm",
};
const embedded = new Map();

function local(url, dir = dist) {
  const name = decodeURIComponent(url.split(/[?#]/, 1)[0]);
  const file = name.startsWith("/")
    ? resolve(dist, "." + name)
    : resolve(dir, name);
  const key = relative(dist, file);
  if (!key || key.startsWith(".." + sep) || key === ".." || isAbsolute(key))
    throw Error("Asset outside game build: " + url);
  return file;
}

function inline(file) {
  const type = mime[extname(file).toLowerCase()];
  if (!type) throw Error("Unsupported arcade asset: " + file);
  if (!embedded.has(file)) {
    embedded.set(
      file,
      "data:" + type + ";base64," + readFileSync(file).toString("base64"),
    );
  }
  return embedded.get(file);
}

const read = (file) => readFileSync(file, "utf8");
const index = read(local("index.html"));
const entry = index.match(
  /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*><\/script>/i,
)?.[1];
if (!entry) throw Error("Expected a Vite entry script in " + dist);

// The game's JS passes these local URLs directly to Drei, Three and Troika.
// Replacing complete literals also works in font workers, outside window.fetch.
const moduleCode = read(local(entry))
  .replace(/^\s*\/\/[#@] sourceMappingURL=.*$/gm, "")
  .replace(
    /(["'`])((?:\.\/|\/)[\w.\/-]+\.(?:glb|gltf|hdr|exr|jpe?g|png|webp|svg|woff2?|ttf|wasm)(?:\?[^"'\x60\s]*)?)\1/gi,
    (match, quote, url) => {
      const file = local(url);
      // Three also contains fragments such as "/px.png" for unused skyboxes.
      if (url.startsWith("/") && !existsSync(file)) return match;
      return quote + inline(file) + quote;
    },
  )
  .replace(/<\/script/gi, "<\\/script");
if (/\bimport\s*\(\s*["']\.\.?\//.test(moduleCode))
  throw Error("Build the game as a single Vite JS chunk before packaging.");

const styles = [];
for (const tag of index.match(/<link\b[^>]+>/gi) || []) {
  const href = tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (
    !href ||
    /^(?:https?:|data:|\/\/)/i.test(href) ||
    !/\.css(?:[?#]|$)/i.test(href)
  )
    continue;
  const file = local(href);
  const css = read(file)
    .replace(/@import\s+[^;]+;/gi, "")
    .replace(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi, (match, url) =>
      /^(?:data:|#)/i.test(url)
        ? match
        : "url(" + inline(local(url, dirname(file))) + ")",
    );
  styles.push(css);
}
const font = [...embedded.keys()].find((file) =>
  /bebas-neue.*\.woff2?$/.test(file),
);
if (font && !styles.some((css) => /@font-face/i.test(css))) {
  styles.unshift(
    '@font-face{font-family:"Bebas Neue";src:url(' +
      inline(font) +
      ");font-display:swap}",
  );
}

// Remove source bundle references and Google Fonts. Preserve the game's
// markup, viewport settings and embed=1 behavior for local iframe playback.
const html = index
  .replace(/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*><\/script>/gi, "")
  .replace(/<link\b[^>]+>/gi, "")
  .replace(
    /<head>/i,
    `<head>
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'unsafe-inline'; worker-src blob:; img-src data: blob:; connect-src data: blob:; font-src data: blob:">
    <link rel="icon" href="data:,">`,
  )
  .replace(/<\/head>/i, () => "<style>" + styles.join("\n") + "</style></head>")
  .replace(
    /<\/body>/i,
    () => '<script type="module">\n' + moduleCode + "\n</script></body>",
  );
writeFileSync(output, html);
console.log(
  "Packed",
  embedded.size,
  "local game assets into",
  output,
  Buffer.byteLength(html),
  "bytes",
);
