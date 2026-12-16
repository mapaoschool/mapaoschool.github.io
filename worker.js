export default {
  async fetch(request, env) {
    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Range',
        },
      });
    }

    // Latin Mass book: relay this one PDF only
    if (request.method === 'GET' && new URL(request.url).pathname === '/latin-book') {
      const book = await fetch('https://www.fisheaters.com/srpdf/knowyourmass.pdf');
      if (!book.ok) {
        return new Response('Book not available: ' + book.status, {
          status: 502,
          headers: { 'Access-Control-Allow-Origin': '*' },
        });
      }
      return new Response(book.body, {
        headers: {
          'Content-Type': 'application/pdf',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=86400',
        },
      });
    }

    if (request.method !== 'POST') {
      return new Response('Not found', { status: 404 });
    }

    // Only the Ma Pao app may use the AI (and the Anthropic credit)
    if (request.headers.get('Origin') !== 'https://mapaoschool.github.io') {
      return new Response('Not allowed', { status: 403 });
    }

    const body = await request.json();

    // Only the model and answer size the app uses
    if (body.model !== 'claude-sonnet-4-6' || !(body.max_tokens <= 2000)) {
      return new Response('Not allowed', { status: 403 });
    }
    const apikey = env.ANTHROPIC_API_KEY;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apikey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  },
};
