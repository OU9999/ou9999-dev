import { request as httpRequest } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(sourceDirectory, "../../..");

const configuredPath = (name, fallback) =>
  process.env[name] ? resolve(process.cwd(), process.env[name]) : fallback;

const baselineOutput = configuredPath(
  "DESIGN_AB_BASELINE_OUT",
  join(projectRoot, "tmp/design-ab/baseline/out"),
);
const frozenOutput = configuredPath(
  "DESIGN_AB_FROZEN_B_OUT",
  join(projectRoot, "tmp/design-ab/refinement-b/out"),
);
const frozenSnapshot = configuredPath(
  "DESIGN_AB_FROZEN_B_SNAPSHOT",
  join(projectRoot, "tmp/design-ab/refinement-b/snapshot.json"),
);
const currentOutput = configuredPath(
  "DESIGN_AB_CURRENT_OUT",
  join(projectRoot, "out"),
);

const readPort = (name, fallback) => Number(process.env[name] || fallback);

const host = process.env.DESIGN_AB_HOST || "127.0.0.1";
const displayHost = host.includes(":") && !host.startsWith("[")
  ? `[${host}]`
  : host;
const origins = {
  a: `http://${displayHost}:${readPort("DESIGN_AB_A_PORT", 3100)}`,
  b: `http://${displayHost}:${readPort("DESIGN_AB_B_PORT", 3101)}`,
  c: `http://${displayHost}:${readPort("DESIGN_AB_C_PORT", 3103)}`,
};
const dashboardOrigin = `http://${displayHost}:${readPort(
  "DESIGN_AB_DASHBOARD_PORT",
  3102,
)}`;

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const get = async (url) => fetch(url, { cache: "no-store" });

const rawRequest = (origin, path) =>
  new Promise((resolvePromise, rejectPromise) => {
    const url = new URL(origin);
    const request = httpRequest(
      {
        hostname: url.hostname,
        path,
        port: url.port,
      },
      (response) => {
        response.resume();
        response.on("end", () => resolvePromise(response));
      },
    );

    request.on("error", rejectPromise);
    request.end();
  });

const findFirstCss = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name),
  )) {
    const entryPath = join(directory, entry.name);

    if (entry.isDirectory()) {
      const nested = await findFirstCss(entryPath);

      if (nested) {
        return nested;
      }
    }

    if (entry.isFile() && entry.name.endsWith(".css")) {
      return entryPath;
    }
  }

  return null;
};

const checkStaticServer = async (side, root) => {
  const origin = origins[side];
  const routePaths = [
    "/",
    "/about",
    "/en",
    "/en/about",
    "/p/2023-retrospective",
    "/en/p/server-action-with-replicate",
    "/p/courage",
    "/en/p/courage",
    "/p/id-ocr",
    "/en/p/id-ocr",
    "/p/better-infinite-scroll",
    "/en/p/better-infinite-scroll",
    "/p/dynamic-image-placeholder",
    "/en/p/dynamic-image-placeholder",
    "/p/blog-app-router",
    "/en/p/blog-app-router",
    "/tags/next.js",
    "/en/tags/next.js",
  ];

  for (const routePath of routePaths) {
    const response = await get(`${origin}${routePath}`);
    const body = await response.text();
    assert(response.status === 200, `${side} ${routePath}: expected 200`);
    assert(
      response.headers.get("content-type")?.startsWith("text/html"),
      `${side} ${routePath}: expected HTML content type`,
    );
    assert(
      body.includes("data-design-ab-bridge"),
      `${side} ${routePath}: bridge was not injected`,
    );
  }

  const cssPath = await findFirstCss(root);
  assert(cssPath, `${side}: no CSS file found under ${root}`);

  const cssUrl = `${origin}/${relative(root, cssPath).split("\\").join("/")}`;
  const cssResponse = await get(cssUrl);
  assert(cssResponse.status === 200, `${side} CSS: expected 200`);
  assert(
    cssResponse.headers.get("content-type")?.startsWith("text/css"),
    `${side} CSS: expected CSS content type`,
  );
  assert(
    cssResponse.headers.get("access-control-allow-origin") === "*",
    `${side} CSS: expected CORS header`,
  );

  const missingResponse = await get(`${origin}/__design-ab-missing__`);
  assert(missingResponse.status === 404, `${side} missing route: expected 404`);

  const traversalResponse = await rawRequest(origin, "/%2e%2e/package.json");
  assert(
    traversalResponse.statusCode === 403,
    `${side} traversal route: expected 403`,
  );

  const headResponse = await fetch(`${origin}/`, { method: "HEAD" });
  assert(headResponse.status === 200, `${side} HEAD: expected 200`);
  assert((await headResponse.text()) === "", `${side} HEAD: expected empty body`);
};

const checkDashboard = async () => {
  const pageResponse = await get(`${dashboardOrigin}/`);
  const pageBody = await pageResponse.text();
  assert(pageResponse.status === 200, "dashboard: expected 200");
  assert(
    pageResponse.headers.get("content-type")?.startsWith("text/html"),
    "dashboard: expected HTML content type",
  );
  assert(!pageBody.includes("cdn.tailwindcss.com"), "dashboard: CDN Tailwind found");
  assert(pageBody.includes('id="pair-select"'), "dashboard: pair selector missing");
  assert(
    pageBody.includes('id="replay-animations"') && pageBody.includes("disabled"),
    "dashboard: replay button must start disabled",
  );

  const cssResponse = await get(`${dashboardOrigin}/design-ab.css`);
  const cssBody = await cssResponse.text();
  assert(cssResponse.status === 200, "dashboard CSS: expected 200");
  assert(
    cssResponse.headers.get("content-type")?.startsWith("text/css"),
    "dashboard CSS: expected CSS content type",
  );
  assert(cssBody.includes(".ab-app"), "dashboard CSS: compiled styles missing");

  const configResponse = await get(`${dashboardOrigin}/__design-ab/config.json`);
  const config = await configResponse.json();
  assert(configResponse.status === 200, "dashboard config: expected 200");
  assert(config.version === 2, "dashboard config: version mismatch");
  assert(config.origins?.a === origins.a, "dashboard config: A origin mismatch");
  assert(config.origins?.b === origins.b, "dashboard config: B origin mismatch");
  assert(config.origins?.c === origins.c, "dashboard config: C origin mismatch");
  assert(config.versions?.a?.origin === origins.a, "dashboard config: A version mismatch");
  assert(config.versions?.b?.origin === origins.b, "dashboard config: B version mismatch");
  assert(config.versions?.c?.origin === origins.c, "dashboard config: C version mismatch");
  assert(config.pairs?.ab?.left === "a" && config.pairs.ab.right === "b", "dashboard config: AB pair mismatch");
  assert(config.pairs?.ac?.left === "a" && config.pairs.ac.right === "c", "dashboard config: AC pair mismatch");
  assert(config.pairs?.bc?.left === "b" && config.pairs.bc.right === "c", "dashboard config: BC pair mismatch");
  assert(config.defaultPair === "bc", "dashboard config: default pair mismatch");
  assert(config.snapshots?.b, "dashboard config: B snapshot metadata missing");

  const missingResponse = await get(`${dashboardOrigin}/missing`);
  assert(missingResponse.status === 404, "dashboard missing route: expected 404");
};

const smoke = async () => {
  await stat(baselineOutput);
  await stat(frozenOutput);
  await stat(frozenSnapshot);
  await stat(currentOutput);
  assert(
    resolve(frozenOutput) !== resolve(currentOutput),
    "B frozen output must be separate from C current output",
  );

  const snapshot = JSON.parse(await readFile(frozenSnapshot, "utf8"));
  assert(snapshot.version === "B", "B snapshot: version must be B");
  assert(
    Object.keys(snapshot.files ?? {}).length > 0,
    "B snapshot: file hash map is empty",
  );

  await checkStaticServer("a", baselineOutput);
  await checkStaticServer("b", frozenOutput);
  await checkStaticServer("c", currentOutput);
  await checkDashboard();
  console.log(
    "design:ab smoke passed (A/B/C routes, bridge, CSS CORS, traversal, 404, HEAD, pairs)",
  );
};

smoke().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
