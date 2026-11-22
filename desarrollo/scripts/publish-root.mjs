import { cp, readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const developmentRoot = fileURLToPath(new URL("../", import.meta.url));
const root = path.resolve(developmentRoot, "..");
const dist = path.join(developmentRoot, "dist");
const html = await readFile(path.join(dist, "index.html"), "utf8");
if (html.includes("/src/main.jsx") || !html.includes("./assets/")) {
  throw new Error("La portada no contiene los recursos compilados.");
}
for (const match of html.matchAll(/(?:src|href)="\.\/(assets\/[^"\s]+)"/g)) {
  await access(path.join(dist, match[1].split(/[?#]/)[0]));
}
// Publica primero los recursos y al final la portada que los referencia.
await cp(path.join(dist, "assets"), path.join(root, "assets"), { recursive: true });
await cp(path.join(dist, ".htaccess"), path.join(root, ".htaccess"));
await cp(path.join(dist, "index.html"), path.join(root, "index.html"));
await cp(path.join(dist, "sorpresa.html"), path.join(root, "sorpresa.html"));
console.log("Listo para subir desde la carpeta principal: index.html, assets y .htaccess.");
