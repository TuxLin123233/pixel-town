import { checkOrigin } from '../_origin.js'
import { adminAuth } from '../_adminauth.js'
import { removeBlankEntries } from '../_history.js'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-admin-key',
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}

export async function onRequestPost(context) {
  const { request, env } = context
  {
    const g = checkOrigin(request)
    if (!g.ok) return json(g.body, g.status)
  }

  const gate = await adminAuth(env, request)
  if (!gate.ok) return json(gate.body, gate.status)

  if (!env.LIGHTFIELD_KV) {
    return json({ error: 'LIGHTFIELD_KV is not configured' }, 500)
  }

  try {
    const r = await removeBlankEntries(env.LIGHTFIELD_KV)
    return json({ ok: true, removed: r.removed, scanned: r.scanned })
  } catch (err) {
    return json({ error: 'KV clean failed: ' + err.message }, 500)
  }
}
