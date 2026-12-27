// Pone ?v=<huella> en los archivos que carga la web, para que ningún navegador mezcle versiones guardadas.
// Ejecutar con `npm run versionar` después de cambiar algo en sitio/.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const raiz = new URL("./sitio/", import.meta.url);
const sinVersion = (texto) => texto.replace(/\?v=[0-9a-f]{8}/g, "");
const archivos = readdirSync(raiz, { recursive: true, withFileTypes: true })
  .filter((entrada) => entrada.isFile())
  .map((entrada) => `${entrada.parentPath}/${entrada.name}`.replaceAll("\\", "/"))
  .sort();

const huella = createHash("sha256");
for (const ruta of archivos) {
  huella.update(/\.(html|css|js)$/.test(ruta) ? sinVersion(readFileSync(ruta, "utf8")) : readFileSync(ruta));
}
const version = `?v=${huella.digest("hex").slice(0, 8)}`;

for (const ruta of archivos.filter((nombre) => /\.(html|js)$/.test(nombre))) {
  const antes = readFileSync(ruta, "utf8");
  const despues = sinVersion(antes)
    .replace(/((?:src|href|content)="(?:https:\/\/[^"?]+\/)?(?:css|js|img)\/[^"?]+)"/g, `$1${version}"`)
    .replace(/(from "\.\/[\w-]+\.js)"/g, `$1${version}"`);
  if (despues !== antes) writeFileSync(ruta, despues);
}
console.log(`Versión ${version}`);
