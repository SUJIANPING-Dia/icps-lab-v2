const layoutOrigin = 'https://room-layout-3d-01a22b.zuanzhiyun60.chatgpt.site';
const sessionCookie = '__Host-room-editor';

const resources = new Map([
  ['layout', { path: '/api/layout', methods: ['GET', 'PUT'], bodyLimit: 8192 }],
  ['session', { path: '/api/editor/session', methods: ['GET', 'POST', 'DELETE'], bodyLimit: 2048 }],
]);

export default async function space3D(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const resource = resources.get(req.query?.resource);
  if (!resource) {
    return res.status(404).json({ error: '找不到 3D 空間配置的服務。' });
  }

  const method = req.method;
  if (!resource.methods.includes(method)) {
    res.setHeader('Allow', resource.methods.join(', '));
    return res.status(405).json({ error: '這個操作不支援此請求方式。' });
  }

  const headers = new Headers({ Accept: 'application/json' });
  if (method !== 'GET') {
    if (!req.headers.host || req.headers.origin !== `https://${req.headers.host}`) {
      return res.status(403).json({ error: '請從官網的 3D 導覽頁操作。' });
    }
    headers.set('Origin', layoutOrigin);
  }

  let body;
  if (method === 'POST' || method === 'PUT') {
    const contentType = req.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
    if (contentType !== 'application/json' || !req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ error: '送出的資料格式不正確。' });
    }
    body = JSON.stringify(req.body);
    if (Buffer.byteLength(body) > resource.bodyLimit) {
      return res.status(413).json({ error: '送出的資料超過大小限制。' });
    }
    headers.set('Content-Type', 'application/json');
  }

  const isSession = req.query.resource === 'session';
  if (isSession || method === 'PUT') {
    const cookies = (req.headers.cookie ?? '').split(';').map(cookie => cookie.trim());
    const editorCookies = cookies.filter(cookie => cookie.startsWith(`${sessionCookie}=`));
    if (editorCookies.length > 0) {
      headers.set('Cookie', editorCookies.join('; '));
    }
  }

  try {
    const reply = await fetch(new URL(resource.path, layoutOrigin), {
      method,
      headers,
      body,
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    const payload = await reply.json();

    if (isSession && method !== 'GET') {
      // The existing host-only editor session stays scoped to the site that set it.
      const cookie = reply.headers.getSetCookie().find(value => value.startsWith(`${sessionCookie}=`));
      if (cookie) res.setHeader('Set-Cookie', cookie);
    }
    const retryAfter = reply.headers.get('Retry-After');
    if (retryAfter) res.setHeader('Retry-After', retryAfter);

    return res.status(reply.status).json(payload);
  } catch {
    return res.status(502).json({ error: '暫時無法連線至 3D 空間配置服務，請稍後再試。' });
  }
}
