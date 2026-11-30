import assert from 'node:assert/strict';
import test from 'node:test';
import space3D from '../api/space-3d.js';

const host = 'icps-lab.com';
const editorCookie = '__Host-room-editor=example-session';
const jsonHeaders = { host, origin: `https://${host}`, 'content-type': 'application/json' };

async function request(overrides = {}) {
  const response = {
    headers: new Headers(),
    setHeader(name, value) {
      this.headers.set(name, value);
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
    },
  };
  await space3D({ method: 'GET', query: { resource: 'layout' }, headers: { host }, ...overrides }, response);
  return response;
}

test('visitors receive the published revision without forwarding their cookies', async (t) => {
  const published = { revision: 4, layout: null };
  const fetch = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url.pathname, '/api/layout');
    assert.equal(options.headers.has('Cookie'), false);
    assert.equal(options.redirect, 'error');
    return Response.json(published);
  });

  const response = await request({ headers: { host, cookie: editorCookie } });
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(response.body, published);
});

test('cross-origin writes and invalid routes are rejected before contacting the editor', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch');
  const crossOrigin = await request({ method: 'PUT', headers: { ...jsonHeaders, origin: 'https://example.com' } });
  assert.equal(crossOrigin.statusCode, 403);

  const invalidResource = await request({ query: { resource: 'unknown' } });
  assert.equal(invalidResource.statusCode, 404);

  const invalidMethod = await request({ method: 'POST' });
  assert.equal(invalidMethod.statusCode, 405);
  assert.equal(invalidMethod.headers.get('Allow'), 'GET, PUT');
  assert.equal(fetch.mock.callCount(), 0);
});

test('the sign-in response forwards only the editor session cookie', async (t) => {
  const authenticated = { authenticated: true };
  const session = `${editorCookie}; Path=/; Secure; HttpOnly; SameSite=Strict`;
  const headers = new Headers();
  headers.append('Set-Cookie', 'other=example');
  headers.append('Set-Cookie', session);
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url.pathname, '/api/editor/session');
    assert.equal(options.headers.get('Origin'), url.origin);
    assert.equal(options.headers.has('Cookie'), false);
    return Response.json(authenticated, { headers });
  });

  const response = await request({
    method: 'POST', query: { resource: 'session' },
    headers: { ...jsonHeaders, cookie: 'other=example' }, body: { password: 'example-password' },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.headers.get('Set-Cookie'), session);
  assert.deepEqual(response.body, authenticated);
});

test('publishing preserves editor authentication and the upstream revision conflict', async (t) => {
  const payload = { revision: 3, layout: { version: 1, items: [] } };
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url.pathname, '/api/layout');
    assert.equal(options.headers.get('Cookie'), editorCookie);
    assert.equal(options.headers.get('Origin'), url.origin);
    assert.deepEqual(JSON.parse(options.body), payload);
    return Response.json({ error: '配置已有更新。' }, { status: 409 });
  });

  const response = await request({
    method: 'PUT', headers: { ...jsonHeaders, cookie: `other=example; ${editorCookie}` }, body: payload,
  });
  assert.equal(response.statusCode, 409);
  assert.deepEqual(response.body, { error: '配置已有更新。' });
});
