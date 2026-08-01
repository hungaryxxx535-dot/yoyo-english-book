export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = url.pathname;
    if (path === '/' || path === '') path = '/index.html';
    try {
      const asset = await env.ASSETS.fetch(new Request(url.origin + path, request));
      if (asset.status < 400) return asset;
      return env.ASSETS.fetch(new Request(url.origin + '/index.html', request));
    } catch(e) {
      return new Response('Not found', { status: 404 });
    }
  }
};
