import type { Page } from "@playwright/test";

export function waitForHydration({ page }: { page: Page }) {
  return page.waitForFunction(
    () => window["useNuxtApp"]?.().isHydrating === false,
  );
}
