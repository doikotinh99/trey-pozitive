"use strict";

import { qsa } from "../core/dom.js";
import { delegate } from "../core/events.js";

/**
 * Initializes accessible horizontal tablists across Pozitive pages
 * (Home Service Explorer, Symptom Triage Board, Product Detail Dossier).
 * @returns {void}
 */
export function initTabs() {
  const roots = qsa('[data-js="tabs"]');
  if (roots.length === 0) return;

  for (const root of roots) {
    delegate(root, "click", '[data-js="tab-btn"]', (_event, btn) => {
      const targetId = btn.getAttribute("aria-controls");
      if (!targetId) return;

      for (const tab of qsa('[data-js="tab-btn"]', root)) {
        const isActive = tab === btn;
        tab.setAttribute("aria-selected", String(isActive));
        tab.classList.toggle("tabs-bar__btn--active", isActive);
      }

      for (const panel of qsa('[data-js="tab-panel"]', root)) {
        panel.hidden = panel.id !== targetId;
      }
    });
  }
}
