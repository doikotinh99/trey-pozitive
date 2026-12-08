"use strict";

import { qs, qsa } from "../core/dom.js";
import { delegate } from "../core/events.js";

/**
 * Initializes print-coupon buttons on the Special Offers page.
 * @returns {void}
 */
export function initCouponPrint() {
  const grid = qs('[data-js="coupon-grid"]');
  if (!grid) return;

  delegate(grid, "click", '[data-js="print-coupon"]', (_event, btn) => {
    const cards = qsa('[data-js="coupon-card"]', grid);
    for (const card of cards) {
      card.classList.remove("coupon-card--print-target");
    }
    const targetCard = btn.closest('[data-js="coupon-card"]');
    if (targetCard) {
      targetCard.classList.add("coupon-card--print-target");
    }
    window.print();
  });
}
