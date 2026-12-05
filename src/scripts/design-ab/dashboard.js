const channel = "design-ab";

const routes = Object.freeze({
  about: "/about",
  "better-infinite-scroll": "/p/better-infinite-scroll",
  blog: "/p/blog-app-router",
  courage: "/p/courage",
  "dynamic-image-placeholder": "/p/dynamic-image-placeholder",
  home: "/",
  "id-ocr": "/p/id-ocr",
  retrospective: "/p/2023-retrospective",
  tag: "/tags/next.js",
  technical: "/p/server-action-with-replicate",
});

const pairs = Object.freeze({
  ab: { left: "a", right: "b" },
  ac: { left: "a", right: "c" },
  bc: { left: "b", right: "c" },
});

const viewportSizes = Object.freeze({
  390: { height: 844, width: 390 },
  768: { height: 1024, width: 768 },
  1440: { height: 1000, width: 1440 },
});

const elements = {
  aFrame: document.querySelector("#frame-a"),
  aOrigin: document.querySelector("#a-origin"),
  aOpen: document.querySelector("#open-a"),
  aStage: document.querySelector('.ab-frame-stage[data-side="a"]'),
  bFrame: document.querySelector("#frame-b"),
  bOrigin: document.querySelector("#b-origin"),
  bOpen: document.querySelector("#open-b"),
  bStage: document.querySelector('.ab-frame-stage[data-side="b"]'),
  cOrigin: document.querySelector("#c-origin"),
  environmentStatus: document.querySelector("#environment-status"),
  frameALabel: document.querySelector("#frame-a-label"),
  frameATitle: document.querySelector("#frame-a-title"),
  frameBLabel: document.querySelector("#frame-b-label"),
  frameBTitle: document.querySelector("#frame-b-title"),
  localeSelect: document.querySelector("#locale-select"),
  pairSelect: document.querySelector("#pair-select"),
  replayAnimations: document.querySelector("#replay-animations"),
  routeSelect: document.querySelector("#route-select"),
  syncScroll: document.querySelector("#sync-scroll"),
  viewportSelect: document.querySelector("#viewport-select"),
};

const frames = {
  a: elements.aFrame,
  b: elements.bFrame,
};

const stages = {
  a: elements.aStage,
  b: elements.bStage,
};

const state = {
  config: null,
  locale: "ko",
  pair: "bc",
  replaySequence: 0,
  replayPending: new Set(),
  route: "home",
  syncScroll: true,
  viewport: 390,
};

const isRoute = (value) => typeof value === "string" && value in routes;

const isLocale = (value) => value === "ko" || value === "en";

const isPair = (value) => typeof value === "string" && value in pairs;

const isViewport = (value) => Number(value) in viewportSizes;

const readInitialState = () => {
  const params = new URLSearchParams(window.location.search);
  const requestedPair = params.get("pair");
  const requestedRoute = params.get("route");
  const requestedLocale = params.get("locale");
  const requestedViewport = params.get("viewport");

  if (isPair(requestedPair)) {
    state.pair = requestedPair;
  }

  if (isRoute(requestedRoute)) {
    state.route = requestedRoute;
  }

  if (isLocale(requestedLocale)) {
    state.locale = requestedLocale;
  }

  if (isViewport(requestedViewport)) {
    state.viewport = Number(requestedViewport);
  }
};

const updateQuery = () => {
  const params = new URLSearchParams();
  params.set("pair", state.pair);
  params.set("route", state.route);
  params.set("locale", state.locale);
  params.set("viewport", String(state.viewport));
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}?${params.toString()}`,
  );
};

const pathForState = () => {
  const routePath = routes[state.route];

  if (state.locale === "ko") {
    return routePath;
  }

  return routePath === "/" ? "/en" : `/en${routePath}`;
};

const versionForPanel = (panel) => {
  const pair = state.config?.pairs?.[state.pair] ?? pairs[state.pair];
  return panel === "a" ? pair.left : pair.right;
};

const versionForPanelMeta = (panel) => {
  const versionId = versionForPanel(panel);
  const version = state.config?.versions?.[versionId];

  if (!version) {
    throw new Error(`Unknown comparison version: ${versionId}`);
  }

  return version;
};

const pageUrl = (panel) => {
  const version = versionForPanelMeta(panel);
  const url = new URL(pathForState(), version.origin);
  url.searchParams.set("__design_ab_side", panel);
  return url.toString();
};

const setStageScale = (stage) => {
  if (!stage) {
    return;
  }

  const availableWidth = stage.clientWidth;
  const viewportSize = viewportSizes[state.viewport];
  const scale = Math.min(1, Math.max(0.18, availableWidth / viewportSize.width));
  stage.style.setProperty("--ab-scale", scale.toFixed(4));
  stage.style.setProperty("--ab-frame-height", `${viewportSize.height}px`);
  stage.style.setProperty("--ab-viewport-width", `${viewportSize.width}px`);
};

const setAllStageScales = () => {
  setStageScale(elements.aStage);
  setStageScale(elements.bStage);
};

const setPanelMeta = (panel) => {
  const version = versionForPanelMeta(panel);
  const stage = stages[panel];
  const label = panel === "a" ? elements.frameALabel : elements.frameBLabel;
  const title = panel === "a" ? elements.frameATitle : elements.frameBTitle;
  const frame = frames[panel];

  if (label) {
    label.textContent = version.label;
  }

  if (title) {
    title.textContent = version.title;
  }

  if (stage) {
    stage.dataset.version = version.id;
  }

  if (frame) {
    frame.title = `${version.label} · ${state.locale} · ${state.route}`;
  }
};

const setFrameSource = (panel) => {
  const frame = frames[panel];
  const stage = stages[panel];
  const source = pageUrl(panel);

  if (!frame || !stage) {
    return;
  }

  setPanelMeta(panel);

  if (frame.dataset.designAbSource === source) {
    return;
  }

  state.replayPending.delete(panel);
  stage.dataset.ready = "false";
  frame.dataset.designAbSource = source;
  frame.src = source;
};

const resetFrameScroll = (panel) => {
  const frame = frames[panel];
  const version = versionForPanelMeta(panel);

  frame?.contentWindow?.postMessage(
    {
      channel,
      type: "scroll-to",
      top: 0,
    },
    version.origin,
  );
};

const handleFrameLoad = (panel) => {
  stages[panel].dataset.ready = "true";

  if (state.replayPending.delete(panel)) {
    resetFrameScroll(panel);
  }
};

const replayAnimations = () => {
  if (!state.config || elements.replayAnimations.disabled) {
    return;
  }

  const replayToken = `${Date.now()}-${state.replaySequence}`;
  state.replaySequence += 1;

  for (const panel of ["a", "b"]) {
    const frame = frames[panel];
    const stage = stages[panel];

    if (!frame || !stage) {
      continue;
    }

    const replayUrl = new URL(pageUrl(panel));
    replayUrl.searchParams.set("__design_ab_replay", `${replayToken}-${panel}`);
    state.replayPending.add(panel);
    stage.dataset.ready = "false";
    frame.dataset.designAbSource = replayUrl.toString();
    frame.src = replayUrl.toString();
  }
};

const setOpenLink = (panel) => {
  const link = panel === "a" ? elements.aOpen : elements.bOpen;

  if (link) {
    link.href = pageUrl(panel);
  }
};

const renderFrames = () => {
  setFrameSource("a");
  setFrameSource("b");
  setOpenLink("a");
  setOpenLink("b");
  setAllStageScales();
  updateQuery();
};

const receiveFrameMessage = (event) => {
  const message = event.data;
  const side = message?.side;
  const frame = side ? frames[side] : null;

  if (!state.config || !frame || !stages[side]) {
    return;
  }

  const expectedVersion = versionForPanelMeta(side);

  if (
    event.source !== frame.contentWindow ||
    event.origin !== expectedVersion.origin ||
    message?.channel !== channel
  ) {
    return;
  }

  if (message.type === "ready") {
    stages[side].dataset.ready = "true";
    return;
  }

  if (
    message.type !== "scroll" ||
    !state.syncScroll ||
    !Number.isFinite(Number(message.top))
  ) {
    return;
  }

  const otherSide = side === "a" ? "b" : "a";
  const targetFrame = frames[otherSide];
  const targetVersion = versionForPanelMeta(otherSide);

  targetFrame?.contentWindow?.postMessage(
    {
      channel,
      type: "scroll-to",
      top: Number(message.top),
    },
    targetVersion.origin,
  );
};

const changePair = (event) => {
  if (isPair(event.target.value)) {
    state.pair = event.target.value;
    renderFrames();
  }
};

const changeRoute = (event) => {
  state.route = event.target.value;
  renderFrames();
};

const changeLocale = (event) => {
  state.locale = event.target.value;
  renderFrames();
};

const changeViewport = (event) => {
  state.viewport = Number(event.target.value);
  setAllStageScales();
  updateQuery();
};

const changeScrollSync = (event) => {
  state.syncScroll = event.target.checked;
};

const connectResizeObserver = () => {
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(setAllStageScales);
    observer.observe(elements.aStage);
    observer.observe(elements.bStage);
    return;
  }

  window.addEventListener("resize", setAllStageScales);
};

const loadConfig = async () => {
  const response = await fetch("/__design-ab/config.json", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`config request failed: ${response.status}`);
  }

  return response.json();
};

const showConfigError = (error) => {
  console.error(error);
  elements.replayAnimations.disabled = true;
  elements.environmentStatus.textContent =
    "비교 서버 설정을 읽지 못했습니다. start 명령을 다시 실행하세요.";
};

const showConnectedEnvironment = () => {
  elements.aOrigin.textContent = state.config.versions.a.origin;
  elements.bOrigin.textContent = state.config.versions.b.origin;
  elements.cOrigin.textContent = state.config.versions.c.origin;
  elements.environmentStatus.textContent = "A/B/C 정적 서버 연결됨";
};

const initialize = async () => {
  readInitialState();
  elements.routeSelect.value = state.route;
  elements.localeSelect.value = state.locale;
  elements.pairSelect.value = state.pair;
  elements.viewportSelect.value = String(state.viewport);
  elements.syncScroll.checked = state.syncScroll;

  try {
    state.config = await loadConfig();
    if (!state.config.pairs?.[state.pair]) {
      state.pair = state.config.defaultPair ?? "bc";
    }
    elements.pairSelect.value = state.pair;
    showConnectedEnvironment();
    renderFrames();
    elements.replayAnimations.disabled = false;
  } catch (error) {
    showConfigError(error);
  }
};

elements.replayAnimations.addEventListener("click", replayAnimations);
elements.pairSelect.addEventListener("change", changePair);
elements.routeSelect.addEventListener("change", changeRoute);
elements.localeSelect.addEventListener("change", changeLocale);
elements.viewportSelect.addEventListener("change", changeViewport);
elements.syncScroll.addEventListener("change", changeScrollSync);
elements.aFrame.addEventListener("load", () => handleFrameLoad("a"));
elements.bFrame.addEventListener("load", () => handleFrameLoad("b"));
window.addEventListener("message", receiveFrameMessage);
connectResizeObserver();
initialize();
