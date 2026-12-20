interface Segnalazione {
  slug: string;
  testo: string;
  email: string;
  lang: string;
  ts: string;
}

type Env = { SEGNALAZIONI?: { put: (key: string, value: string) => Promise<void> } };

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'invalid json' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const slug = String(body?.slug || '').trim().slice(0, 120);
  const testo = String(body?.testo || '').trim().slice(0, 2000);
  const email = String(body?.email || '').trim().slice(0, 200);
  const lang = String(body?.lang || 'it').slice(0, 5);

  if (!slug || !testo) {
    return new Response(JSON.stringify({ ok: false, error: 'missing fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const entry: Segnalazione = { slug, testo, email, lang, ts: new Date().toISOString() };

  if (!env || !env.SEGNALAZIONI || typeof env.SEGNALAZIONI.put !== 'function') {
    return new Response(JSON.stringify({ ok: false, error: 'storage not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    await env.SEGNALAZIONI.put(`${Date.now()}-${slug}`, JSON.stringify(entry));
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'storage failure' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const onRequest = async () =>
  new Response(JSON.stringify({ ok: false, error: 'method not allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });
