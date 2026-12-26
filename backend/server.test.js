const assert = require('node:assert/strict');
const { test } = require('node:test');

const app = require('./server');

test('trusts exactly one Render proxy hop for client IP detection', () => {
  assert.equal(app.get('trust proxy'), 1);
});

test('health endpoint works when requests include a forwarded client IP', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  });

  const address = server.address();
  assert.ok(address && typeof address === 'object');

  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`, {
    headers: {
      'X-Forwarded-For': '203.0.113.10',
    },
  });

  assert.equal(response.status, 200);
  const payload = await response.json();
  assert.equal(payload.status, 'OK');
});
