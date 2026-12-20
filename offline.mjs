import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const result = await build({
  stdin: {
    contents: `import React from "react";import {createRoot} from "react-dom/client";
 import Page from "./app/page";import "./app/design.css";import "./app/story.css";import "./app/career.css";import "./app/projects.css";import "./app/highlights.css";import "./app/examples.css";import "./app/cover.css";import "./app/showcase.css";import "./app/motion.css";import "./app/impact.css";
 createRoot(document.getElementById("root")).render(<Page/>);`,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  bundle: true,
  write: false,
  jsx: "automatic",
  minify: true,
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
  loader: { ".woff2": "dataurl" },
  outdir: "build",
  target: "es2020",
});
const css = result.outputFiles.find((f) => f.path.endsWith(".css")).text;
const js = result.outputFiles.find((f) => f.path.endsWith(".js")).text;
const types = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
};
const assets = {};
for (const file of [
  ...readdirSync("public/screens")
    .filter(
      (file) =>
        !["gaza-home.webp", "gaza-updates.webp", "gaza-about.webp"].includes(
          file,
        ),
    )
    .map((file) => "screens/" + file),
  ...readdirSync("public/concepts").map((file) => "concepts/" + file),

  "cv.pdf",
  "profile.jpg",
  "photos/aws.jpg",
  "photos/epfl.jpg",
  "goethe-zertifikat-b1.pdf",
  ...readdirSync("public/assets/testimonials").map(
    (name) => "assets/testimonials/" + name,
  ),
]) {
  const type = types[file.split(".").at(-1)];
  assets["/" + file] =
    "data:" +
    type +
    ";base64," +
    readFileSync("public/" + file).toString("base64");
}
const fontLicenses = readdirSync("licenses")
  .map((file) => readFileSync("licenses/" + file, "utf8"))
  .join("\n");
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nezar Zakout — AI Engineer</title><link rel="icon" href="data:image/svg+xml;base64,${readFileSync("app/icon.svg").toString("base64")}"><style>${css}</style></head><body><template id="licenses">${fontLicenses.replaceAll("<", "&lt;")}</template><div id="root"></div><script>globalThis.localAssets=${JSON.stringify(assets)};</script><script>${js.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
writeFileSync(process.argv[2] || "Nezar.html", html);
