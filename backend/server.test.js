const assert = require('node:assert/strict');
const { after, test } = require('node:test');

const originalNodeEnv = process.env.NODE_ENV;
process.env.NODE_ENV = 'production';
const app = require('./server');

after(() => {
  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;
});

async function withServer(t, run) {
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
  await run(`http://127.0.0.1:${address.port}`);
}

test('trusts exactly one Render proxy hop for client IP detection', () => {
  assert.equal(app.get('trust proxy'), 1);
});

test('health endpoint works when requests include a forwarded client IP', async (t) => {
  await withServer(t, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/health`, {
      headers: { 'X-Forwarded-For': '203.0.113.10' },
    });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, 'OK');
    assert.equal(response.headers.get('cache-control'), 'no-store');
  });
});

test('allows the production frontend origin and omits CORS headers for unrelated origins', async (t) => {
  await withServer(t, async (baseUrl) => {
    const allowed = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://gate-coach-2027-frontend-r1mm.onrender.com' },
    });
    assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://gate-coach-2027-frontend-r1mm.onrender.com');

    const blocked = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'https://untrusted.example' },
    });
    assert.equal(blocked.headers.get('access-control-allow-origin'), null);
  });
});

test('legacy progress endpoints fail closed instead of exposing shared guest data', async (t) => {
  await withServer(t, async (baseUrl) => {
    const cases = [
      ['GET', '/api/progress'],
      ['GET', '/api/progress/summary'],
      ['POST', '/api/progress/syllabus'],
    ];

    for (const [method, path] of cases) {
      const response = await fetch(`${baseUrl}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'POST' ? JSON.stringify({ topicKey: 'test', checked: true }) : undefined,
      });
      assert.equal(response.status, 410, `${method} ${path} should be gone`);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      const payload = await response.json();
      assert.equal(payload.code, 'PROGRESS_STORED_LOCALLY');
    }
  });
});

test('AI endpoints apply a stricter per-IP rate limit than the general API', async (t) => {
  await withServer(t, async (baseUrl) => {
    let finalResponse;
    for (let index = 0; index < 21; index += 1) {
      finalResponse = await fetch(`${baseUrl}/api/ai/rate-limit-check`);
    }
    assert.equal(finalResponse.status, 429);
    assert.match((await finalResponse.json()).error, /AI request limit reached/);
  });
});
