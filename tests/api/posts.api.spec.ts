import { test, expect } from '@playwright/test';

/**
 * API tests use Playwright's `request` fixture.
 * It is an HTTP client. No browser is opened, so these tests are fast.
 *
 * The login practice site has no API, so these examples call JSONPlaceholder,
 * a public fake REST API used for learning: https://jsonplaceholder.typicode.com
 *
 * request.get / post return an APIResponse. You check status and body yourself.
 * UI tests use `expect(locator)`; API tests use `expect(response)`.
 */
const API = 'https://jsonplaceholder.typicode.com';

test('GET /posts/1 returns the first post', async ({ request }) => {
  const response = await request.get(`${API}/posts/1`);

  // 200 means the server found the resource and returned it.
  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
  expect(body.title).toEqual(expect.any(String));
});

test('POST /posts creates a resource and returns 201', async ({ request }) => {
  const newPost = {
    title: 'Playwright API practice',
    body: 'Created from the automation framework',
    userId: 1,
  };

  const response = await request.post(`${API}/posts`, { data: newPost });

  // 201 Created is the usual status when a POST makes a new record.
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body).toMatchObject(newPost);
  // JSONPlaceholder assigns an id even though it does not really save the post.
  expect(body.id).toBeTruthy();
});

test('GET /posts/0 returns 404 for a missing post', async ({ request }) => {
  const response = await request.get(`${API}/posts/0`);

  // 404 means the URL was valid but that id does not exist.
  expect(response.status()).toBe(404);
});
