import type { Page } from '@playwright/test';

/**
 * Safety net: aborts every call that could change data. Only sign-in and
 * sign-out are let through, so tests never edit the real account.
 */
export async function blockWrites(page: Page) {
  await page.route((url) => url.pathname.startsWith('/api/'), (route) => {
    const request = route.request();
    const isAuth = /^\/api\/auth\/(login|logout|refresh)/i.test(new URL(request.url()).pathname);
    return request.method() === 'GET' || isAuth ? route.fallback() : route.abort();
  });
}

/** Fakes API calls under a path prefix and counts them, so a test can prove the fake was used. */
export async function mockApi(page: Page, prefix: string, reply: { status?: number; abort?: boolean }) {
  const calls = { count: 0 };
  await page.route(
    (url) => url.pathname.toLowerCase().startsWith(prefix.toLowerCase()),
    async (route) => {
      calls.count += 1;
      if (reply.abort) return route.abort('internetdisconnected');
      await route.fulfill({ status: reply.status ?? 500, json: {} });
    },
  );
  return calls;
}
