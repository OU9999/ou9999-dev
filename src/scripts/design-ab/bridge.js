(() => {
  const channel = "design-ab";
  const pageUrl = new URL(window.location.href);
  const sideFromUrl = pageUrl.searchParams.get("__design_ab_side");
  let side = sideFromUrl;

  try {
    if (sideFromUrl) {
      window.sessionStorage.setItem("design-ab-side", sideFromUrl);
    } else {
      side = window.sessionStorage.getItem("design-ab-side");
    }
  } catch {
    side = sideFromUrl;
  }

  if (!side || !window.parent || window.parent === window) {
    return;
  }

  let suppressScrollUntil = 0;

  const send = (type, payload = {}) => {
    window.parent.postMessage(
      {
        channel,
        side,
        type,
        ...payload,
      },
      "*",
    );
  };

  const scrollMetrics = () => ({
    height: document.documentElement.scrollHeight,
    top: window.scrollY,
    viewportHeight: window.innerHeight,
  });

  const reportScroll = () => {
    if (Date.now() < suppressScrollUntil) {
      return;
    }

    send("scroll", scrollMetrics());
  };

  const keepBridgeOnInternalLinks = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const anchor = target.closest("a[href]");
    const href = anchor?.getAttribute("href");

    if (!anchor || !href || href.startsWith("#")) {
      return;
    }

    let linkUrl;

    try {
      linkUrl = new URL(href, window.location.href);
    } catch {
      return;
    }

    if (
      linkUrl.origin !== window.location.origin ||
      linkUrl.pathname.startsWith("/__design-ab/")
    ) {
      return;
    }

    linkUrl.searchParams.set("__design_ab_side", side);
    anchor.setAttribute(
      "href",
      `${linkUrl.pathname}${linkUrl.search}${linkUrl.hash}`,
    );
  };

  const receiveMessage = (event) => {
    if (
      event.source !== window.parent ||
      !event.data ||
      event.data.channel !== channel ||
      event.data.type !== "scroll-to"
    ) {
      return;
    }

    const requestedTop = Number(event.data.top);

    if (!Number.isFinite(requestedTop)) {
      return;
    }

    const maxTop = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    suppressScrollUntil = Date.now() + 120;
    window.scrollTo({
      behavior: "auto",
      top: Math.min(maxTop, Math.max(0, requestedTop)),
    });
  };

  const announceReady = () => {
    send("ready", {
      path: window.location.pathname,
    });
    reportScroll();
  };

  window.addEventListener("message", receiveMessage);
  window.addEventListener("scroll", reportScroll, { passive: true });
  window.addEventListener("resize", reportScroll);
  document.addEventListener("click", keepBridgeOnInternalLinks, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", announceReady, {
      once: true,
    });
  } else {
    announceReady();
  }

  window.addEventListener("load", announceReady, { once: true });
})();
