// Supabase Edge Function: api-health
// Prüft mit je einer Mini-Anfrage, ob der Anthropic-Schlüssel gültig ist, Guthaben
// vorhanden ist und beide Produktionsmodelle antworten. Nur mit Admin-Token aufrufbar.
// Gibt niemals Schlüssel oder Antworttexte aus. Kosten pro Aufruf: unter 0,01 $.
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  const admin = Deno.env.get('INVOICE_ADMIN_TOKEN')
  if (!admin || req.headers.get('x-admin-token') !== admin) return json({ error: 'forbidden' }, 403)
  const key = Deno.env.get('ANTHROPIC_API_KEY')
  if (!key) return json({ ok: false, error: 'ANTHROPIC_API_KEY fehlt' }, 500)

  const models = [
    Deno.env.get('ANTHROPIC_MODEL') || 'claude-sonnet-5-5',
    Deno.env.get('ANTHROPIC_MODEL_PREMIUM') || 'claude-opus-5-5',
  ]
  const results = await Promise.all(models.map(async (model) => {
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
        body: JSON.stringify({ model, max_tokens: 32, output_config: { effort: 'low' }, messages: [{ role: 'user', content: 'Antworte nur mit: ok' }] }),
        signal: AbortSignal.timeout(40000),
      })
      const b = await r.json().catch(() => ({}))
      return { model, status: r.status, ok: r.ok, error: b?.error ? { type: b.error.type, message: String(b.error.message).slice(0, 200) } : null }
    } catch (e) {
      return { model, status: 0, ok: false, error: { type: 'network', message: String(e).slice(0, 200) } }
    }
  }))
  return json({ ok: results.every((r) => r.ok), results })
})
