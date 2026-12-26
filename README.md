# Playwright automation framework

Practice project for learning Playwright the way a team would structure it: UI tests, page objects, API tests, HTML reports, and a GitHub Actions workflow.

The UI tests run against the public login page at [practicetestautomation.com](https://practicetestautomation.com/practice-test-login/). That site has no API, so the API tests call [JSONPlaceholder](https://jsonplaceholder.typicode.com), a public fake REST API.

## Technologies

- [Playwright Test](https://playwright.dev/) for browser and API automation
- TypeScript
- GitHub Actions for CI

## Folder structure

```text
data/                 # usernames and passwords used by the tests
pages/                # page objects (LoginPage, LoggedInPage)
tests/                # UI specs, one scenario per file
tests/api/            # HTTP tests that do not open a browser
playwright.config.ts  # browsers, reports, screenshots, traces, video
.github/workflows/    # runs the suite on every push and pull request
```

## What the tests cover

| Scenario | File |
| --- | --- |
| Valid login | `tests/login-demo.spec.ts` |
| Invalid username | `tests/login-negative.spec.ts` |
| Invalid password | `tests/login-invalid-password.spec.ts` |
| Empty username | `tests/login-empty-username.spec.ts` |
| Empty password | `tests/login-empty-password.spec.ts` |
| Both fields empty | `tests/login-empty-fields.spec.ts` |
| Logout | `tests/logout.spec.ts` |
| Refresh and logout | `tests/session.spec.ts` |
| GET, POST, and 404 | `tests/api/posts.api.spec.ts` |

UI tests also run in Chromium, Firefox, and WebKit. API tests run once, in the `api` project, because they do not need a browser.

## How to run the tests

Install dependencies and browsers the first time:

```bash
npm install
npx playwright install
```

Run everything:

```bash
npm test
```

Other commands:

```bash
npm run test:ui       # login tests in all three browsers
npm run test:api      # JSONPlaceholder tests only
npm run test:headed   # watch Chromium while the UI tests run
npm run report        # open the HTML report from the last run
```

Credentials used by the login tests are the ones published on the practice site: username `student`, password `Password123`.

## Page objects

A test does not search for `#username` itself. It asks the page object to log in:

```ts
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('student', 'Password123');
```

`pages/LoginPage.ts` owns the locators. If the page markup changes, the fix goes in that class.

## Reports, screenshots, traces, and video

`playwright.config.ts` is set up so that:

- every run prints a list in the terminal and writes an HTML report to `playwright-report/`
- a screenshot is saved only when a test fails (`test-results/`)
- a trace is recorded on the first retry (retries run in CI)
- video stays off on your machine and is kept on CI only when a test fails

After a run, open the report:

```bash
npm run report
```

The report lists each test, and a failed test includes its screenshot. A trace (when one exists) opens in Playwright's trace viewer and shows each click, the DOM, and the network log.

## CI

`.github/workflows/playwright.yml` runs `npm test` on every push and pull request to `main`. The HTML report is uploaded as a workflow artifact. Screenshots, traces, and videos are uploaded when the job fails. Download them from the Actions run page.

## Sample report

A passing run looks like this in the terminal:

```text
[chromium] › tests/login-demo.spec.ts › Successful login
[chromium] › tests/login-negative.spec.ts › Login should fail with invalid username
[api] › tests/api/posts.api.spec.ts › GET /posts/1 returns the first post
33 passed
```

The HTML report then groups those same tests by browser. Open a test to see the steps (`goto`, `fill`, `click`) and any attachment saved for a failure.
