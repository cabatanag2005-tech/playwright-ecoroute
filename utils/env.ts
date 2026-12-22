/** Saved logged-in session, written by auth.setup.ts. Git-ignored. */
export const AUTH_FILE = 'playwright/.auth/user.json';

export const credentials = {
  // EcoRoute signs in with a username; TEST_USER_EMAIL is accepted as a fallback.
  get username() {
    return process.env.TEST_USER_USERNAME || process.env.TEST_USER_EMAIL || '';
  },
  get password() {
    return process.env.TEST_USER_PASSWORD ?? '';
  },
  get present() {
    return Boolean(this.username && this.password);
  },
};
