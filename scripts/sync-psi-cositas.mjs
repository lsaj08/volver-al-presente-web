import { mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const api = "https://www.googleapis.com/drive/v3/files";
const folderId = "1HOlha49n8MGyMK5F-fVPqRaMDR2zAALw";
const images = new URL("../public/psi-cositas-images/", import.meta.url);
const manifest = new URL("../src/data/psiCositas.generated.json", import.meta.url);
const extensions = new Map([
  ["image/jpeg", "jpg"], ["image/png", "png"], ["image/webp", "webp"],
  ["image/gif", "gif"], ["image/avif", "avif"],
]);

async function request(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`Google respondió HTTP ${response.status}`);
  return response;
}

async function sync(token) {
  const headers = { Authorization: `Bearer ${token}` };
  await request(`${api}/${folderId}?fields=id`, { headers });
  const params = new URLSearchParams({
    q: `'${folderId}' in parents and trashed = false and mimeType contains 'image/'`,
    fields: "nextPageToken,incompleteSearch,files(id,name,mimeType,version)",
    orderBy: "name_natural",
    pageSize: "100",
  });
  const catalog = [];
  const temporary = pathToFileURL(await mkdtemp(new URL("../public/catalog-stage-", import.meta.url)) + sep);
  try {
    do {
      const response = await request(`${api}?${params}`, { headers });
      const { files, nextPageToken, incompleteSearch } = await response.json();
      if (incompleteSearch) throw new Error("Drive devolvió una lista incompleta");
      for (const { id, name, mimeType, version } of files) {
        const extension = extensions.get(mimeType);
        if (!extension) continue;
        if (!/^[\w-]+$/.test(id) || !/^\d+$/.test(version)) {
          throw new Error("Drive devolvió un identificador de imagen inválido");
        }
        const filename = `${id}-${version}.${extension}`;
        const thumbnail = `${id}-${version}-thumb.webp`;
        const media = await request(`${api}/${id}?alt=media`, { headers });
        const original = Buffer.from(await media.arrayBuffer());
        await sharp(original)
          .autoOrient()
          .resize({ width: 720, height: 720, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 76 })
          .toFile(fileURLToPath(new URL(thumbnail, temporary)));
        await writeFile(new URL(filename, temporary), original);
        const title = name.replace(/\.[^.]+$/, "");
        catalog.push({
          src: `/psi-cositas-images/${filename}`,
          thumbnail: `/psi-cositas-images/${thumbnail}`,
          name: /^\d{8}_\d{6}$/.test(title) ? null : title,
        });
      }
      params.delete("pageToken");
      if (nextPageToken) params.set("pageToken", nextPageToken);
    } while (params.has("pageToken"));

    await rm(images, { recursive: true, force: true });
    await rename(temporary, images);
    await writeFile(manifest, JSON.stringify(catalog));
    console.log(`Psicositas: ${catalog.length} imágenes sincronizadas.`);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

const token = process.env.PSI_COSITAS_DRIVE_ACCESS_TOKEN?.trim();
if (!token) throw new Error("Falta PSI_COSITAS_DRIVE_ACCESS_TOKEN.");
await sync(token);
