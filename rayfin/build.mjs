import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = dirname(fileURLToPath(import.meta.url));
const sourceDirectory = join(projectDirectory, "src");
const outputDirectory = join(projectDirectory, "dist");

mkdirSync(outputDirectory, { recursive: true });

for (const filename of readdirSync(sourceDirectory)) {
  copyFileSync(join(sourceDirectory, filename), join(outputDirectory, filename));
}

console.log(`Built ${readdirSync(sourceDirectory).length} static files into dist/`);
