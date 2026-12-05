import { readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  close,
  createDashboardServer,
  createStaticServer,
  listen,
} from "./static-server.mjs";
import { compileDashboardCss } from "./compile-css.mjs";

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(sourceDirectory, "../../..");
const baselineOutput = join(projectRoot, "tmp/design-ab/baseline/out");
const frozenOutput = join(projectRoot, "tmp/design-ab/refinement-b/out");
const frozenSnapshot = join(projectRoot, "tmp/design-ab/refinement-b/snapshot.json");
const currentOutput = join(projectRoot, "out");

const helpText = `Design A/B/C comparison servers

Usage:
  pnpm design:ab:start

Default addresses:
  A baseline  http://127.0.0.1:3100
  B frozen    http://127.0.0.1:3101
  C current   http://127.0.0.1:3103
  Dashboard   http://127.0.0.1:3102

Environment:
  DESIGN_AB_HOST
  DESIGN_AB_A_PORT
  DESIGN_AB_B_PORT
  DESIGN_AB_C_PORT
  DESIGN_AB_DASHBOARD_PORT
  DESIGN_AB_BASELINE_OUT
  DESIGN_AB_FROZEN_B_OUT
  DESIGN_AB_FROZEN_B_SNAPSHOT
  DESIGN_AB_CURRENT_OUT
`;

const readPort = (name, fallback) => {
  const value = process.env[name];

  if (!value) {
    return fallback;
  }

  const port = Number(value);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${name} must be an integer between 1 and 65535`);
  }

  return port;
};

const configuredPath = (name, fallback) => {
  const value = process.env[name];

  if (!value) {
    return fallback;
  }

  return resolve(process.cwd(), value);
};

const assertDirectory = async (directory, label, guidance) => {
  const directoryStat = await stat(directory).catch(() => null);
  const indexStat = await stat(join(directory, "index.html")).catch(() => null);

  if (!directoryStat?.isDirectory() || !indexStat?.isFile()) {
    throw new Error(
      `${label} output or index.html is missing: ${directory}\n${guidance ?? "Run pnpm design:ab:prepare and pnpm build as needed."}`,
    );
  }
};

const readFrozenSnapshot = async (snapshotPath) => {
  const snapshotSource = await readFile(snapshotPath, "utf8").catch(() => null);

  if (!snapshotSource) {
    throw new Error(
      `B frozen snapshot is missing: ${snapshotPath}\nRefusing to use root out/ as B. Restore the preserved B output and snapshot from the export used when B was created. Run pnpm design:ab:freeze-b only when intentionally creating a new B from a known current export.`,
    );
  }

  let snapshot;

  try {
    snapshot = JSON.parse(snapshotSource);
  } catch {
    throw new Error(`B frozen snapshot is not valid JSON: ${snapshotPath}`);
  }

  if (
    snapshot?.version !== "B" ||
    !snapshot.files ||
    typeof snapshot.files !== "object"
  ) {
    throw new Error(
      `B frozen snapshot is invalid: ${snapshotPath}\nExpected a version B snapshot with a files hash map.`,
    );
  }

  return snapshot;
};

const originFor = (host, port) => {
  const displayHost = host.includes(":") && !host.startsWith("[")
    ? `[${host}]`
    : host;

  return `http://${displayHost}:${port}`;
};

const start = async () => {
  if (process.argv.includes("--help")) {
    console.log(helpText);
    return;
  }

  const host = process.env.DESIGN_AB_HOST || "127.0.0.1";
  const aPort = readPort("DESIGN_AB_A_PORT", 3100);
  const bPort = readPort("DESIGN_AB_B_PORT", 3101);
  const cPort = readPort("DESIGN_AB_C_PORT", 3103);
  const dashboardPort = readPort("DESIGN_AB_DASHBOARD_PORT", 3102);
  const aRoot = configuredPath("DESIGN_AB_BASELINE_OUT", baselineOutput);
  const bRoot = configuredPath("DESIGN_AB_FROZEN_B_OUT", frozenOutput);
  const bSnapshotPath = configuredPath(
    "DESIGN_AB_FROZEN_B_SNAPSHOT",
    frozenSnapshot,
  );
  const cRoot = configuredPath("DESIGN_AB_CURRENT_OUT", currentOutput);

  await assertDirectory(aRoot, "A baseline");
  const bSnapshot = await readFrozenSnapshot(bSnapshotPath);
  await assertDirectory(
    bRoot,
    "B frozen",
    "Restore the preserved B output from the export used when B was created; do not label the current C out/ as the old B.",
  );
  await assertDirectory(cRoot, "C current");

  const [bridgeSource, css] = await Promise.all([
    readFile(resolve(sourceDirectory, "bridge.js")),
    compileDashboardCss(),
  ]);
  const aOrigin = originFor(host, aPort);
  const bOrigin = originFor(host, bPort);
  const cOrigin = originFor(host, cPort);
  const dashboardOrigin = originFor(host, dashboardPort);
  const config = {
    origins: {
      a: aOrigin,
      b: bOrigin,
      c: cOrigin,
    },
    pairs: {
      ab: {
        label: "A ↔ B",
        left: "a",
        right: "b",
      },
      ac: {
        label: "A ↔ C",
        left: "a",
        right: "c",
      },
      bc: {
        label: "B ↔ C",
        left: "b",
        right: "c",
      },
    },
    ports: {
      a: aPort,
      b: bPort,
      c: cPort,
      dashboard: dashboardPort,
    },
    snapshots: {
      b: {
        createdAt: bSnapshot.createdAt ?? null,
        head: bSnapshot.head ?? null,
      },
    },
    version: 2,
    versions: {
      a: {
        id: "a",
        label: "A · 기존 디자인",
        origin: aOrigin,
        title: "기존 디자인",
      },
      b: {
        id: "b",
        label: "B · 첫 개선",
        origin: bOrigin,
        title: "첫 개선 결과",
      },
      c: {
        id: "c",
        label: "C · 붓질 재통합",
        origin: cOrigin,
        title: "붓질 재통합 결과",
      },
    },
    defaultPair: "bc",
  };
  const servers = [
    createStaticServer({ bridgeSource, root: aRoot }),
    createStaticServer({ bridgeSource, root: bRoot }),
    createStaticServer({ bridgeSource, root: cRoot }),
    createDashboardServer({
      config,
      css,
      root: sourceDirectory,
    }),
  ];

  try {
    await Promise.all([
      listen(servers[0], aPort, host),
      listen(servers[1], bPort, host),
      listen(servers[2], cPort, host),
      listen(servers[3], dashboardPort, host),
    ]);
  } catch (error) {
    await Promise.all(servers.map((server) => close(server)));
    throw error;
  }

  console.log(`A baseline  ${aOrigin}`);
  console.log(`B frozen    ${bOrigin}`);
  console.log(`C current   ${cOrigin}`);
  console.log(`Dashboard   ${dashboardOrigin}`);
  console.log("Press Ctrl-C to stop all comparison servers.");

  let shuttingDown = false;
  const shutdown = async (signal) => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    await Promise.all(servers.map((server) => close(server)));
    console.log(`Stopped (${signal}).`);
  };

  process.once("SIGINT", () => {
    shutdown("SIGINT").then(() => process.exit(0));
  });
  process.once("SIGTERM", () => {
    shutdown("SIGTERM").then(() => process.exit(0));
  });
};

start().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
