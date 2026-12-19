import { createMfWorker } from '@mf/core/worker';
import { SITE } from './config/site';
import { SITE_MCP_QUERIES, SITE_MCP_TOOLS } from './lib/mcp-tools';

const baseWorker = createMfWorker({
  site: SITE,
  mcpTools: SITE_MCP_TOOLS,
  mcpQueries: SITE_MCP_QUERIES,
});

export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/subscribe' && request.method === 'POST') {
      try {
        const origin = request.headers.get('Origin') || request.headers.get('Referer') || '';
        const host = url.hostname.toLowerCase();
        if (origin && !origin.toLowerCase().includes(host) && !host.includes('localhost') && !host.includes('127.0.0.1')) {
          return new Response(JSON.stringify({ ok: false, error: 'origin_mismatch' }), {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        const body = (await request.json().catch(() => ({}))) as Record<string, any>;
        const email = String(body.email || '').trim().toLowerCase().slice(0, 120);
        const zip = String(body.zip || '').replace(/\D/g, '').slice(0, 5);
        const timeline = String(body.timeline || '1-3_months').trim().slice(0, 40);
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return new Response(JSON.stringify({ ok: false, error: 'invalid_email' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        const meta = JSON.stringify({
          email,
          zip,
          timeline,
          state: String(body.state || '').slice(0, 4),
          material: String(body.material || '').slice(0, 32),
          sqft: Number(body.sqft) || 0,
          pitch: String(body.pitch || '').slice(0, 8),
          low: Number(body.low) || 0,
          typical: Number(body.typical) || 0,
          high: Number(body.high) || 0,
        }).slice(0, 500);
        const country = String((request as any).cf?.country || '').slice(0, 8);
        const referrer = String(body.referrer || '').slice(0, 195);
        const sid = String(body.sid || '').slice(0, 32);
        const path = String(body.path || '/calculator/').slice(0, 120);

        if (env?.DB) {
          await env.DB.prepare(
            `INSERT INTO events (type, path, meta, referrer, country, sid) VALUES (?, ?, ?, ?, ?, ?)`
          )
            .bind('lead_subscribe', path, meta, referrer, country, sid)
            .run();
        }
        return new Response(JSON.stringify({ ok: true, zip, timeline }), {
          status: 200,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        });
      } catch {
        return new Response(JSON.stringify({ ok: false, error: 'server_error' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }
    return baseWorker.fetch(request, env, ctx);
  },
};
