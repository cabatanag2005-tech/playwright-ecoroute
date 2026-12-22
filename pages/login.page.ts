import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly togglePassword: Locator;
  readonly rememberMe: Locator;
  readonly rememberMeLabel: Locator;
  readonly loginButton: Locator;
  readonly signupLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly errorMessage: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Welcome Back' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.togglePassword = page.getByRole('button', { name: 'Show or hide password' });
    this.rememberMe = page.getByRole('checkbox', { name: 'Remember me' });
    // A styled box covers the real checkbox, so users (and tests) click the label text.
    this.rememberMeLabel = page.getByText('Remember me', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.errorMessage = page.getByRole('alert')
      .or(page.getByText(/invalid|incorrect|wrong|not found|failed/i)).first();
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string, { remember = false } = {}) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    if (remember) await this.rememberMeLabel.click();
    await this.loginButton.click();
  }
}
