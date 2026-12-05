"use client";

import { useEffect, type RefObject } from "react";

const isolatedElements = new Map<HTMLElement, { inert: boolean; invisible: boolean }>();
let activeIsolations = 0;
let bodyAlreadyClipped = false;
let isolationObserver: MutationObserver | null = null;

const maintainIsolation = (): void => {
  isolatedElements.forEach((_original, element) => {
    if (!element.isConnected) return;
    if (!element.inert) element.setAttribute("inert", "");
    if (!element.classList.contains("invisible")) element.classList.add("invisible");
  });
  if (!document.body.classList.contains("overflow-hidden")) document.body.classList.add("overflow-hidden");
};

const useLabIsolation = (rootRef: RefObject<HTMLDivElement | null>, preservedSelector?: string): void => {
  /** The development study occupies the viewport; hide the inherited site shell from keyboard and assistive navigation until the study closes. */
  useEffect(() => {
    const rootElement = rootRef.current;
    if (activeIsolations === 0) bodyAlreadyClipped = document.body.classList.contains("overflow-hidden");
    activeIsolations += 1;
    let branch: HTMLElement | null = rootElement;
    while (branch?.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling === branch || !(sibling instanceof HTMLElement) || ["SCRIPT", "STYLE", "LINK"].includes(sibling.tagName)) continue;
        if (preservedSelector && sibling.matches(preservedSelector)) continue;
        if (!isolatedElements.has(sibling)) isolatedElements.set(sibling, { inert: sibling.inert, invisible: sibling.classList.contains("invisible") });
        sibling.setAttribute("inert", "");
        sibling.classList.add("invisible");
      }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }
    document.body.classList.add("overflow-hidden");
    isolationObserver?.disconnect();
    isolationObserver = new MutationObserver(maintainIsolation);
    isolatedElements.forEach((_original, element) => { isolationObserver?.observe(element, { attributes: true, attributeFilter: ["class", "inert"] }); });
    isolationObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    rootElement?.setAttribute("data-lab-ready", "true");
    return () => {
      rootElement?.removeAttribute("data-lab-ready");
      activeIsolations -= 1;
      if (activeIsolations > 0) return;
      isolationObserver?.disconnect();
      isolationObserver = null;
      isolatedElements.forEach(({ inert, invisible }, element) => {
        element.toggleAttribute("inert", inert);
        if (!invisible) element.classList.remove("invisible");
      });
      isolatedElements.clear();
      if (!bodyAlreadyClipped) document.body.classList.remove("overflow-hidden");
    };
  }, [rootRef, preservedSelector]);
};

export { useLabIsolation };
