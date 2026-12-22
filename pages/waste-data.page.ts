import type { Page } from '@playwright/test';

export class WasteDataPage {
  constructor(readonly page: Page) {}
  heading = () => this.page.getByRole('heading', { name: 'Waste Data Analytics' });
  importButton = () => this.page.getByRole('button', { name: 'Import Data' });
  exportButton = () => this.page.getByRole('button', { name: 'Export CSV' });
  areaScope = () => this.page.getByRole('button', { name: /^(All|Active) Areas$/ });
  search = () => this.page.getByRole('textbox', { name: 'Search area...' });
  wasteType = () => this.page.getByRole('combobox')
    .filter({ has: this.page.getByRole('option', { name: 'All waste types' }) });
  // A native <select> exposes no locator for its current choice, so CSS is needed here.
  selectedWasteType = () => this.wasteType().locator('option:checked');
  noRecords = () => this.page.getByText('No matching waste collection records');
  async goto() {
    await this.page.goto('/waste-data');
  }
}
