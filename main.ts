import { mkdir, writeFile } from "node:fs/promises";

const excuse =
  "Sorry I'm late — your chimney had a 'no solicitors' sign, so I queued at the front door behind three carolers and a raccoon.";

if (excuse.length > 140) throw new Error("excuse over the 140-character gate");

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", excuse + "\n", "utf8");
