import type { Page } from '@playwright/test';

export class DashboardPage {
  constructor(readonly page: Page) {}
  heading = () => this.page.getByRole('heading', { name: 'Dashboard', level: 1 });
  historyHeading = () => this.page.getByRole('heading', { name: 'Waste Collection History' });
  insightHeading = () => this.page.getByRole('heading', { name: 'EcoRoute AI Insight' });
  previousWeek = () => this.page.getByRole('button', { name: 'Previous 7 days' });
  expandMap = () => this.page.getByRole('button', { name: 'Expand map' });
  async goto() {
    await this.page.goto('/dashboard');
  }
}
