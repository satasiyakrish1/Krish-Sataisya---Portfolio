export async function onRequestPost(context) {
  const cors = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  };

  try {
    const { token } = await context.request.json();
    if (!token) {
      return new Response(JSON.stringify({ success: false, error: 'Missing token' }), { status: 400, headers: cors });
    }

    const secret = context.env.TURNSTILE_SECRET_KEY;
    if (!secret) {
      return new Response(JSON.stringify({ success: false, error: 'Server secret not configured' }), { status: 500, headers: cors });
    }

    const formData = new FormData();
    formData.append('secret', secret);
    formData.append('response', token);
    const ip = context.request.headers.get('CF-Connecting-IP');
    if (ip) formData.append('remoteip', ip);

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    const result = await verifyRes.json();
    return new Response(JSON.stringify({ success: Boolean(result.success) }), {
      status: result.success ? 200 : 400,
      headers: cors,
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500, headers: cors });
  }
}
