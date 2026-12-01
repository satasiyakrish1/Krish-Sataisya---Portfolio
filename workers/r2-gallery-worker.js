const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif)$/i;

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, OPTIONS',
        },
      });
    }

    const files = [];
    let cursor;
    do {
      const listed = await env.BUCKET.list({ cursor });
      for (const obj of listed.objects) {
        if (IMAGE_RE.test(obj.key) && !obj.key.startsWith('thumbs/')) {
          files.push({
            key: obj.key,
            lastModified: obj.uploaded ? obj.uploaded.toISOString() : '',
            size: obj.size,
          });
        }
      }
      cursor = listed.truncated ? listed.cursor : undefined;
    } while (cursor);

    files.sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));

    return new Response(JSON.stringify({ files }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60',
      },
    });
  },
};
