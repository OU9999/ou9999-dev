import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(sourceDirectory, "../../..");
const sourceOutput = join(projectRoot, "out");
const frozenDirectory = join(projectRoot, "tmp/design-ab/refinement-b");
const frozenOutput = join(frozenDirectory, "out");
const snapshotPath = join(frozenDirectory, "snapshot.json");

const pathExists = async (path) => Boolean(await stat(path).catch(() => null));

const hashFile = async (filePath) => {
  const content = await readFile(filePath);
  return createHash("sha256").update(content).digest("hex");
};

const collectFiles = async (directory, root = directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = {};

  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name),
  )) {
    const entryPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      Object.assign(files, await collectFiles(entryPath, root));
      continue;
    }

    if (!entry.isFile()) {
      throw new Error(`B freeze does not support symlinks or special files: ${entryPath}`);
    }

    const relativePath = relative(root, entryPath).split(sep).join("/");
    files[relativePath] = await hashFile(entryPath);
  }

  return files;
};

const freezeB = async () => {
  if (process.argv.includes("--help")) {
    console.log(
      "Usage: pnpm design:ab:freeze-b\n\nCopies the current root out/ once into the frozen B artifact. Existing artifacts are never overwritten.",
    );
    return;
  }

  const sourceStat = await stat(sourceOutput).catch(() => null);

  if (!sourceStat?.isDirectory() || !(await pathExists(join(sourceOutput, "index.html")))) {
    throw new Error(`Current B source output is missing: ${sourceOutput}`);
  }

  if (existsSync(frozenDirectory) || existsSync(snapshotPath)) {
    throw new Error(
      `Frozen B artifact already exists at ${frozenDirectory}; refusing to overwrite it. Remove or archive it explicitly before a new freeze.`,
    );
  }

  await mkdir(dirname(frozenDirectory), { recursive: true });
  await cp(sourceOutput, frozenOutput, {
    errorOnExist: true,
    force: false,
    recursive: true,
  });

  const files = await collectFiles(frozenOutput);
  const snapshot = {
    createdAt: new Date().toISOString(),
    description: "Explicit frozen B production export",
    files,
    source: "out",
    version: "B",
  };

  await writeFile(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(`Frozen B ready: ${frozenOutput}`);
  console.log(`Snapshot written once: ${snapshotPath}`);
};

freezeB().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
