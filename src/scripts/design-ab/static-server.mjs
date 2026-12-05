import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, posix, resolve, sep } from "node:path";

const bridgeScriptPath = "/__design-ab/bridge.js";

const contentTypes = new Map([
  [".avif", "image/avif"],
  [".css", "text/css; charset=utf-8"],
  [".gif", "image/gif"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".mp4", "video/mp4"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

const forbiddenPath = (pathname) => {
  const decodedPath = decodeURIComponent(pathname);

  if (decodedPath.includes("\0") || decodedPath.includes("\\")) {
    return true;
  }

  return decodedPath.split("/").some((segment) => segment === "..");
};

const requestPathname = (requestUrl) => {
  if (!requestUrl) {
    return { pathname: "/", status: 400 };
  }

  const queryStart = requestUrl.search(/[?#]/);
  const pathname = queryStart === -1
    ? requestUrl
    : requestUrl.slice(0, queryStart);

  if (!pathname.startsWith("/")) {
    return { pathname: "/", status: 400 };
  }

  try {
    if (forbiddenPath(pathname)) {
      return { pathname, status: 403 };
    }

    return { pathname: decodeURIComponent(pathname), status: 200 };
  } catch {
    return { pathname, status: 400 };
  }
};

const isInsideRoot = (root, target) =>
  target === root || target.startsWith(`${root}${sep}`);

const findFile = async (root, pathname) => {
  const routePath = pathname.replace(/^\/+|\/+$/g, "");
  const directPath = resolve(root, routePath);

  if (!isInsideRoot(root, directPath)) {
    return { status: 403 };
  }

  const candidates = [directPath];

  if (routePath.length === 0) {
    candidates.push(join(root, "index.html"));
  } else {
    candidates.push(join(directPath, "index.html"));

    if (!routePath.endsWith(".html")) {
      candidates.push(`${directPath}.html`);
    }
  }

  for (const candidate of candidates) {
    if (!isInsideRoot(root, candidate)) {
      return { status: 403 };
    }

    try {
      const fileStat = await stat(candidate);

      if (fileStat.isFile()) {
        return { filePath: candidate, fileStat, status: 200 };
      }
    } catch (error) {
      if (error?.code !== "ENOENT" && error?.code !== "ENOTDIR") {
        throw error;
      }
    }
  }

  return { status: 404 };
};

const setCommonHeaders = (response) => {
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Vary", "Origin");
};

const sendText = (request, response, status, text) => {
  const body = Buffer.from(text, "utf8");

  response.statusCode = status;
  response.setHeader("Content-Length", body.byteLength);
  response.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  response.end(body);
};

const serveBuffer = (request, response, status, contentType, body) => {
  response.statusCode = status;
  response.setHeader("Content-Length", body.byteLength);
  response.setHeader("Content-Type", contentType);

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  response.end(body);
};

const htmlWithBridge = (body) => {
  const bridgeTag = `<script src="${bridgeScriptPath}" data-design-ab-bridge></script>`;

  if (body.includes("data-design-ab-bridge")) {
    return body;
  }

  if (/<\/body\s*>/i.test(body)) {
    return body.replace(/<\/body\s*>/i, `${bridgeTag}</body>`);
  }

  return `${body}${bridgeTag}`;
};

const createStaticRequestHandler = ({ bridgeSource, root }) => {
  const resolvedRoot = resolve(root);

  return async (request, response) => {
    setCommonHeaders(response);

    if (request.method === "OPTIONS") {
      response.statusCode = 204;
      response.end();
      return;
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      response.setHeader("Allow", "GET, HEAD, OPTIONS");
      sendText(request, response, 405, "Method Not Allowed\n");
      return;
    }

    const parsedPath = requestPathname(request.url);

    if (parsedPath.status !== 200) {
      sendText(
        request,
        response,
        parsedPath.status,
        parsedPath.status === 403 ? "Forbidden\n" : "Bad Request\n",
      );
      return;
    }

    if (parsedPath.pathname === bridgeScriptPath) {
      serveBuffer(
        request,
        response,
        200,
        "text/javascript; charset=utf-8",
        bridgeSource,
      );
      return;
    }

    const result = await findFile(resolvedRoot, parsedPath.pathname);

    if (result.status !== 200 || !result.filePath || !result.fileStat) {
      sendText(
        request,
        response,
        result.status,
        result.status === 403 ? "Forbidden\n" : "Not Found\n",
      );
      return;
    }

    const extension = posix.extname(result.filePath).toLowerCase();
    const contentType =
      contentTypes.get(extension) ?? "application/octet-stream";

    if (extension === ".html") {
      const source = await readFile(result.filePath, "utf8");
      const body = Buffer.from(htmlWithBridge(source), "utf8");
      serveBuffer(request, response, 200, contentType, body);
      return;
    }

    const body = await readFile(result.filePath);
    serveBuffer(request, response, 200, contentType, body);
  };
};

const createStaticServer = ({ bridgeSource, root }) => {
  const requestHandler = createStaticRequestHandler({ bridgeSource, root });
  const server = createServer((request, response) => {
    requestHandler(request, response).catch((error) => {
      if (!response.headersSent) {
        setCommonHeaders(response);
      sendText(request, response, 500, "Internal Server Error\n");
      } else {
        response.destroy(error);
      }
    });
  });

  return server;
};

const createDashboardServer = ({ config, css, root }) => {
  const resolvedRoot = resolve(root);
  const dashboardFiles = new Map([
    ["/", "dashboard.html"],
    ["/index.html", "dashboard.html"],
    ["/design-ab.css", null],
    ["/dashboard.js", "dashboard.js"],
    ["/favicon.ico", "favicon.svg"],
    ["/favicon.svg", "favicon.svg"],
  ]);

  const server = createServer(async (request, response) => {
    setCommonHeaders(response);

    if (request.method === "OPTIONS") {
      response.statusCode = 204;
      response.end();
      return;
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      response.setHeader("Allow", "GET, HEAD, OPTIONS");
      sendText(request, response, 405, "Method Not Allowed\n");
      return;
    }

    const parsedPath = requestPathname(request.url);

    if (parsedPath.status !== 200) {
      sendText(
        request,
        response,
        parsedPath.status,
        parsedPath.status === 403 ? "Forbidden\n" : "Bad Request\n",
      );
      return;
    }

    if (parsedPath.pathname === "/__design-ab/config.json") {
      const body = Buffer.from(JSON.stringify(config), "utf8");
      serveBuffer(
        request,
        response,
        200,
        "application/json; charset=utf-8",
        body,
      );
      return;
    }

    const fileName = dashboardFiles.get(parsedPath.pathname);

    if (parsedPath.pathname === "/design-ab.css") {
      serveBuffer(
        request,
        response,
        200,
        "text/css; charset=utf-8",
        Buffer.from(css, "utf8"),
      );
      return;
    }

    if (!fileName) {
      sendText(request, response, 404, "Not Found\n");
      return;
    }

    const filePath = resolve(resolvedRoot, fileName);
    const fileStat = await stat(filePath).catch(() => null);

    if (!fileStat?.isFile()) {
      sendText(request, response, 404, "Not Found\n");
      return;
    }

    const extension = posix.extname(filePath).toLowerCase();
    const contentType =
      contentTypes.get(extension) ?? "application/octet-stream";
    const body = await readFile(filePath);
    serveBuffer(request, response, 200, contentType, body);
  });

  return server;
};

const listen = (server, port, host) =>
  new Promise((resolvePromise, rejectPromise) => {
    const handleError = (error) => {
      server.off("listening", handleListening);
      rejectPromise(error);
    };
    const handleListening = () => {
      server.off("error", handleError);
      resolvePromise(server);
    };

    server.once("error", handleError);
    server.once("listening", handleListening);
    server.listen(port, host);
  });

const close = (server) =>
  new Promise((resolvePromise) => {
    if (!server.listening) {
      resolvePromise();
      return;
    }

    server.close(() => resolvePromise());
  });

export { close, createDashboardServer, createStaticServer, listen };
