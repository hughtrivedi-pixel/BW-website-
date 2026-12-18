import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const routes = [
  "/",
  "/difference",
  "/programs",
  "/robotics-steam",
  "/tuition",
  "/about",
  "/parent-resources",
  "/contact",
  "/schedule-tour",
  "/programs/infant-toddler",
  "/programs/preschool",
  "/programs/pre-kindergarten",
  "/programs/school-age",
  "/programs/summer-camp",
  "/testimonials",
  "/affordable-daycare-workforce-solutions",
  "/es",
  "/es/la-diferencia",
  "/es/programas",
  "/es/robotica-steam",
  "/es/colegiatura",
  "/es/nosotros",
  "/es/preguntas",
  "/es/contacto",
  "/es/visita",
  "/es/programas/bebes-y-ninos-pequenos",
  "/es/programas/preescolar",
  "/es/programas/pre-kinder",
  "/es/despues-de-la-escuela",
  "/es/campamento-de-verano",
  "/es/testimonios",
  "/es/workforce-solutions",
  "/404",
];

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
const { render } = await import(pathToFileURL(ssrEntry).href);

// Which built files each page needs, so the HTML can ask for them straight away.
const manifestDir = path.join(distDir, ".vite");
const manifest = JSON.parse(fs.readFileSync(path.join(manifestDir, "manifest.json"), "utf-8"));
fs.rmSync(manifestDir, { recursive: true }); // build info, not part of the website
function pageScripts(key, found = new Set()) {
  const entry = manifest[key];
  if (!entry) throw new Error(`No built code found for ${key}`);
  if (found.has(entry.file)) return found;
  found.add(entry.file);
  for (const dep of entry.imports ?? []) pageScripts(dep, found);
  return found;
}

const MARKER = '<div id="root"></div>';
if (!template.includes(MARKER)) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

// Strip the sitewide defaults that each route now provides itself.
function stripDefaults(html) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/i, "")
    .replace(/\s*<meta\s+name="description"[^>]*>/gi, "")
    .replace(/\s*<meta\s+property="og:(title|description|url|type|image)"[^>]*>/gi, "")
    .replace(/\s*<meta\s+name="twitter:(title|description|card|image)"[^>]*>/gi, "")
    .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, "");
}

for (const route of routes) {
  const { html, head, pageFile } = render(route);
  let page = template.replace(MARKER, `<div id="root">${html}</div>`);
  page = stripDefaults(page);
  const preloads = [...pageScripts(pageFile)]
    .filter((file) => !template.includes(file))
    .map((file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}">`)
    .join("\n    ");
  page = page.replace("</head>", `  ${preloads}\n    ${head}\n  </head>`);
  if (route === "/es" || route.startsWith("/es/")) page = page.replace('<html lang="en">', '<html lang="es">');

  // The 404 page is written to dist/404.html for Apache's ErrorDocument.
  if (route === "/404") {
    fs.writeFileSync(path.join(distDir, "404.html"), page);
    console.log(`prerendered ${route}`);
    continue;
  }

  const outDir = route === "/" ? distDir : path.join(distDir, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), page);
  console.log(`prerendered ${route}`);
}

console.log(`Prerendered ${routes.length} routes.`);
