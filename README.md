npm run report# EcoRoute Playwright E2E Suite

40 test cases (plus one login setup) for https://ecorouteai.com, a waste collection
management app. Layout follows
[deanbarquio/playwright-automation](https://github.com/deanbarquio/playwright-automation).

## Setup
    npm install
    npx playwright install chromium
    cp .env.example .env.test     # Windows: copy .env.example .env.test

Add a test account to `.env.test`. It must have finished onboarding. Without it,
logged-in tests are skipped.

## Run
    npm test
    npm run report
    npm run typecheck

## Coverage notes
The app has no origin/destination search, eco/fastest choice, transport modes or saved
trips. Those suggested areas are covered by their nearest equivalents: route planning,
collection areas, trucks and collection records.

The suite does not change account data: all write calls except sign-in and sign-out are
blocked. So adding trucks, starting operations and saving records are not tested.
Failure tests (TC-33 to TC-37) check the page stays usable, not the error wording.

# Test Case Matrix

| ID | Title | Module | Priority | Spec file |
|---|---|---|---|---|
| TC-01 | valid login leaves the login page | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-02 | wrong credentials show an error and stay on login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-03 | empty submit does not sign in | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-04 | password is masked until revealed | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-05 | remember me can be toggled | Authentication & Session | Low | `tests/e2e/auth/auth.spec.ts` |
| TC-06 | sign up link opens the signup page | Authentication & Session | Low | `tests/e2e/auth/auth.spec.ts` |
| TC-07 | forgot password link opens the reset page | Authentication & Session | Medium | `tests/e2e/auth/auth.spec.ts` |
| TC-08 | logout clears the session | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-09 | signed-out visit to dashboard redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-10 | signed-out visit to waste data redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-11 | signed-out visit to route planning redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-12 | signed-out visit to account settings redirects to login | Authentication & Session | High | `tests/e2e/auth/auth.spec.ts` |
| TC-13 | planner shows date, areas, trucks and summary cards | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-14 | route table shows distance, status and ETA columns | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-15 | route search with no match shows the empty state | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-16 | collection areas dialog opens and closes | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-17 | area search filters the list | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-18 | truck management dialog offers adding a truck | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-19 | an operation control reflects the current state | Route Planning | High | `tests/e2e/routes/route-planning.spec.ts` |
| TC-20 | total distance persists after reload | Route Planning | Medium | `tests/e2e/routes/route-planning.spec.ts` |
| TC-21 | dashboard shows history, insight and map | Dashboard & Collection Records | High | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-22 | sidebar links open each main page | Dashboard & Collection Records | High | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-23 | waste data shows import and export actions | Dashboard & Collection Records | High | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-24 | waste type filter keeps the chosen type | Dashboard & Collection Records | Medium | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-25 | record search with no match shows the empty state | Dashboard & Collection Records | Medium | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-26 | area scope button switches between all and active | Dashboard & Collection Records | Low | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-27 | session survives a page reload | Dashboard & Collection Records | High | `tests/e2e/booking-or-trips/collections.spec.ts` |
| TC-28 | account page shows the signed-in user details | Settings, Errors, Responsive | High | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-29 | edit profile reveals an editable field | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-30 | current password is masked until revealed | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-31 | mismatched new passwords are rejected | Settings, Errors, Responsive | High | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-32 | data preferences shows overview and safe defaults | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/settings.spec.ts` |
| TC-33 | a server error keeps the user on a usable login form | Settings, Errors, Responsive | High | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-34 | a dropped connection keeps the user on a usable login form | Settings, Errors, Responsive | High | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-35 | waste API 500 keeps the page usable | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-36 | route API 500 keeps the planner usable | Settings, Errors, Responsive | High | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-37 | vehicle API 500 still lets the truck dialog close | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-38 | login form fits a mobile screen | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-39 | route planning has no sideways scrolling on mobile | Settings, Errors, Responsive | Medium | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
| TC-40 | sidebar and logout are visible on desktop | Settings, Errors, Responsive | Low | `tests/e2e/profile-or-settings/resilience-responsive.spec.ts` |
