import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(sourceDirectory, "../../..");
const baselineDirectory = join(projectRoot, "tmp/design-ab/baseline");
const baselineOutput = join(baselineDirectory, "out");
const baselineSha = "fe61a53";
const packageManager = process.platform === "win32" ? "pnpm.cmd" : "pnpm";

const run = (command, args, cwd) => {
  const result = spawnSync(command, args, {
    cwd,
    env: process.env,
    stdio: "inherit",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed`);
  }
};

const readCommand = (command, args, cwd) => {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    env: process.env,
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed`);
  }

  return result.stdout.trim();
};

const pathExists = (path) => existsSync(path);

const ensureBaselineWorktree = (commit) => {
  if (!pathExists(baselineDirectory)) {
    mkdirSync(dirname(baselineDirectory), { recursive: true });
    run(
      "git",
      ["worktree", "add", "--detach", baselineDirectory, commit],
      projectRoot,
    );
    return;
  }

  const isWorktree = readCommand(
    "git",
    ["-C", baselineDirectory, "rev-parse", "--is-inside-work-tree"],
    projectRoot,
  );

  if (isWorktree !== "true") {
    throw new Error(
      `Baseline path exists but is not a git worktree: ${baselineDirectory}`,
    );
  }

  const currentCommit = readCommand(
    "git",
    ["-C", baselineDirectory, "rev-parse", "HEAD"],
    projectRoot,
  );

  if (currentCommit !== commit) {
    throw new Error(
      `Baseline worktree is ${currentCommit}, expected ${commit}. It was not switched or reset.`,
    );
  }

  const changes = readCommand(
    "git",
    ["-C", baselineDirectory, "status", "--porcelain"],
    projectRoot,
  );

  if (changes) {
    throw new Error(
      `Baseline worktree has local changes. Resolve them without this command: ${baselineDirectory}`,
    );
  }
};

const prepare = async () => {
  const commit = readCommand(
    "git",
    ["rev-parse", "--verify", `${baselineSha}^{commit}`],
    projectRoot,
  );

  ensureBaselineWorktree(commit);

  if (!(await pathExists(join(baselineDirectory, "node_modules/.modules.yaml")))) {
    console.log("Installing baseline dependencies from the local pnpm store…");
    run(
      packageManager,
      ["install", "--offline", "--frozen-lockfile"],
      baselineDirectory,
    );
  }

  console.log(`Building A baseline at ${commit}…`);
  run(packageManager, ["build"], baselineDirectory);

  if (!(await pathExists(join(baselineOutput, "index.html")))) {
    throw new Error(`Baseline build did not produce ${baselineOutput}/index.html`);
  }

  console.log(`A baseline ready: ${baselineOutput}`);
  console.log("B current output remains the root out/ directory.");
};

prepare().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
