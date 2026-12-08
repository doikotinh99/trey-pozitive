"use strict";

import { initMobileMenu } from "./components/menu.js";
import { initScrollUi } from "./components/scroll-ui.js";
import { initAccordions } from "./components/accordion.js";
import { initTabs } from "./components/tabs.js";
import { initCouponPrint, initPromoCopy } from "./components/coupon-print.js";
import { initLightbox } from "./components/lightbox.js";
import { initCatalogPage } from "./pages/catalog-page.js";
import { initProductDetailPage } from "./pages/product-detail.js";
import { initGlossaryPage } from "./pages/glossary.js";

/**
 * Application entry point executed once the DOM is ready.
 * @returns {void}
 */
function initApp() {
  initMobileMenu();
  initScrollUi();
  initAccordions();
  initTabs();
  initCouponPrint();
  initPromoCopy();
  initLightbox();
  initCatalogPage();
  initProductDetailPage();
  initGlossaryPage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
