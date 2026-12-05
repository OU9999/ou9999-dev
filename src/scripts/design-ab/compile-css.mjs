import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const postcss = require(
  require.resolve("postcss", {
    paths: [dirname(require.resolve("@tailwindcss/postcss"))],
  }),
);

const compileDashboardCss = async () => {
  const sourcePath = resolve(sourceDirectory, "dashboard.css");
  const source = await readFile(sourcePath, "utf8");
  const result = await postcss([tailwindcss()]).process(source, {
    from: sourcePath,
  });

  return result.css;
};

export { compileDashboardCss };
