import type { Locator, Page } from '@playwright/test';

export class Sidebar {
  readonly logout: Locator;
  constructor(readonly page: Page) {
    this.logout = page.getByRole('button', { name: /logout$/i });
  }
  link(name: 'Dashboard' | 'Waste Data' | 'Route Planning' | 'Settings'): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }
}
