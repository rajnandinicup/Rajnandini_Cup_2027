import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_EXT = [".webp", ".jpg", ".jpeg", ".png", ".avif", ".svg"];

/** Returns "/images/logo.png" style path if a file with that base name exists in /public. */
export function findAsset(baseWithoutExt: string): string | null {
  for (const ext of IMAGE_EXT) {
    const rel = `${baseWithoutExt}${ext}`;
    if (fs.existsSync(path.join(PUBLIC_DIR, rel))) return `/${rel}`;
  }
  return null;
}

export type ImageItem = { src: string; alt: string; caption: string; album: string };

/** Camera and WhatsApp file names ("WhatsApp Image 2026-...", "IMG_1234") get no caption. */
const AUTO_NAME = /^(whatsapp[ _-]?image|img[ _-]?\d|dsc[ _-]?\d|pxl[ _-]|photo[ _-]?\d|image[ _-]?\d|screenshot|\d{6,})/i;

function prettify(name: string) {
  return name
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Lists images in /public/<dir>. Sub-folders become albums (gallery filters). */
export function listImages(dir: string): ImageItem[] {
  const root = path.join(PUBLIC_DIR, dir);
  if (!fs.existsSync(root)) return [];
  const items: ImageItem[] = [];
  const walk = (folder: string, album: string) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) {
        walk(full, prettify(entry.name));
      } else if (IMAGE_EXT.includes(path.extname(entry.name).toLowerCase())) {
        const rel = path.relative(PUBLIC_DIR, full).split(path.sep).map(encodeURIComponent).join("/");
        const pretty = AUTO_NAME.test(entry.name) ? "" : prettify(entry.name);
        items.push({ src: `/${rel}`, alt: pretty || "Rajnandini Cup photo", caption: pretty, album });
      }
    }
  };
  walk(root, "");
  return items;
}
