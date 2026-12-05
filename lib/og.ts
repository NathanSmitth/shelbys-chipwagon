import { readFile } from "node:fs/promises";
import { join } from "node:path";

// next/og needs woff or ttf files (not woff2), so these ship with the repo.
export async function ogFonts() {
  const load = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
  const [black, extra, body] = await Promise.all([
    load("BigShoulders-900.woff"),
    load("BigShoulders-800.woff"),
    load("Figtree-500.woff"),
  ]);
  return [
    { name: "Big Shoulders", data: black, weight: 900 as const, style: "normal" as const },
    { name: "Big Shoulders", data: extra, weight: 800 as const, style: "normal" as const },
    { name: "Figtree", data: body, weight: 500 as const, style: "normal" as const },
  ];
}
