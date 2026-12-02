// koersquiz.pages.dev — kort adres voor KoersQuiz.
// Geeft alles door aan de quiz op koersconnect.pages.dev (pagina's + /api/quiz).
export async function onRequest({ request, env }) {
  const target = env.TARGET || 'https://koersconnect.pages.dev';
  const url = new URL(request.url);
  let path = url.pathname;
  if (!path.startsWith('/api/') && !path.startsWith('/quiz')) path = '/quiz' + (path === '/' ? '/' : path);
  const upstream = new URL(path + url.search, target);
  const init = { method: request.method, headers: new Headers(request.headers), redirect: 'follow' };
  init.headers.delete('host');
  if (!['GET', 'HEAD'].includes(request.method)) init.body = await request.arrayBuffer();
  const res = await fetch(upstream, init);
  const headers = new Headers(res.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  return new Response(res.body, { status: res.status, headers });
}
