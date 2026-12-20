export const prerender = true;

export function GET() {
  const client = import.meta.env.PUBLIC_ADSENSE_CLIENT;
  if (!client) {
    return new Response('', { status: 404 });
  }
  const pubId = String(client).replace(/^ca-/, '');
  const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
