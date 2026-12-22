import type { Page } from '@playwright/test';

export class SettingsPage {
  constructor(readonly page: Page) {}
  heading = (name: string) => this.page.getByRole('heading', { name, exact: true });
  text = (value: string) => this.page.getByText(value, { exact: true }).first();
  editProfile = () => this.page.getByRole('button', { name: 'Edit profile' });
  firstTextbox = () => this.page.getByRole('textbox').first();
  currentPassword = () => this.page.getByLabel('Current Password', { exact: true });
  newPassword = () => this.page.getByLabel('New Password', { exact: true });
  confirmPassword = () => this.page.getByLabel('Confirm New Password', { exact: true });
  showPassword = () => this.page.getByRole('button', { name: 'Show password' }).first();
  updatePassword = () => this.page.getByRole('button', { name: 'Update Password' });
  mismatchMessage = () => this.page.getByText(/(do not|don.t) match|must match|mismatch/i).first();
  region = (name: string) => this.page.getByRole('region', { name });
  exportAll = () => this.page.getByRole('button', { name: 'Export all data' });
  deleteSelected = () => this.page.getByRole('button', { name: 'Delete selected' });
  async goto(section: 'account' | 'security' | 'data-preferences') {
    await this.page.goto(`/settings/${section}`);
  }
}
