#!/usr/bin/env node
const fs = require('fs')
const https = require('https')
const ORG = '37534bc7-0956-4541-8384-a104c5b0cda3'
const BUY = 'https://buy.polar.sh/polar_cl_iw7VGZvSvkqETX4aFsa8MlEGAN7Dl9BCcXjfF0PecLX'
const PAGE = 'https://qordjr2037-ctrl.github.io/patchpilot-audit-action/pro/'
const [file, key = ''] = process.argv.slice(2)
let data = {}
try { data = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { data = {} }
const vulns = Object.values(data.vulnerabilities || {})
const order = ['info', 'low', 'moderate', 'high', 'critical']
const cmp = (a, b) => {
  const x = a.split(/[.-]/).map(n => parseInt(n, 10) || 0), y = b.split(/[.-]/).map(n => parseInt(n, 10) || 0)
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0)
  return 0
}
const bounds = (v) => {
  const out = []
  for (const x of v.via || []) if (x && typeof x === 'object' && typeof x.range === 'string') {
    for (const m of x.range.matchAll(/<\s*=?\s*v?(\d+\.\d+\.\d+[^\s|]*)/g)) out.push({ v: m[1], inclusive: /<\s*=/.test(m[0]) })
  }
  return out
}
const safeFloor = (v) => {
  const b = bounds(v)
  if (!b.length || b.some(x => x.inclusive)) return ''
  return b.map(x => x.v).sort(cmp).pop()
}
const audit = [], minor = new Map(), major = new Map(), over = {}, none = []
for (const v of vulns.sort((a, b) => order.indexOf(b.severity) - order.indexOf(a.severity))) {
  const f = v.fixAvailable
  if (f === true) audit.push(v.name)
  else if (f && typeof f === 'object') (f.isSemVerMajor ? major : minor).set(f.name, { to: f.version, why: v.name + ' (' + v.severity + ')' })
  else {
    const s = v.isDirect ? '' : safeFloor(v)
    if (s) over[v.name] = '>=' + s
    else none.push(v.name + ' (' + v.severity + (v.isDirect ? ', direct' : ', transitive') + ')')
  }
}
const steps = []
if (audit.length) steps.push({ t: 'Safe, no breaking change: npm audit fix (' + audit.length + ' package(s): ' + audit.join(', ') + ')', c: 'npm audit fix' })
for (const [n, x] of minor) steps.push({ t: 'Non-breaking upgrade for ' + x.why, c: 'npm install ' + n + '@' + x.to })
for (const [n, x] of major) steps.push({ t: 'BREAKING major upgrade for ' + x.why + ': run your tests right after this one', c: 'npm install ' + n + '@' + x.to })
if (Object.keys(over).length) steps.push({ t: 'Transitive packages with no direct fix: add to package.json, then npm install', c: JSON.stringify({ overrides: over }, null, 2) })
const tail = none.length ? ['', 'No patched version published (replace, remove, or accept the risk): ' + none.join(', ')] : []
const full = () => {
  const l = ['# npm audit upgrade plan', '', vulns.length + ' vulnerable package(s), ' + steps.length + ' step(s). Apply in this order and run your tests after each BREAKING step.', '']
  steps.forEach((s, i) => l.push((i + 1) + '. ' + s.t, '', '```', s.c, '```', ''))
  return l.concat(tail).join('\n') + '\n'
}
const teaser = (msg) => {
  const l = ['# npm audit upgrade plan (preview)', '', vulns.length + ' vulnerable package(s) -> ' + steps.length + ' step(s): ' + (audit.length ? 1 : 0) + ' npm audit fix, ' + minor.size + ' non-breaking install(s), ' + major.size + ' breaking major upgrade(s), ' + Object.keys(over).length + ' override(s).', '']
  if (steps[0]) l.push('1. ' + steps[0].t, '', '```', steps[0].c, '```', '')
  if (steps.length > 1) l.push((steps.length > 2 ? 'Steps 2-' + steps.length + ' need' : 'Step 2 needs') + ' a PatchPilot Pro key (exact install commands in a safe order and the package.json overrides block).', '')
  if (msg) l.push(msg, '')
  l.push('Get a key (USD 12 once, never expires): ' + BUY, 'Then: PATCHPILOT_KEY=<key> npx github:qordjr2037-ctrl/patchpilot-audit-action --plan', 'About Pro: ' + PAGE)
  return l.concat(tail).join('\n') + '\n'
}
const validate = (k) => new Promise((res) => {
  const body = JSON.stringify({ key: k, organization_id: ORG })
  const req = https.request({ method: 'POST', host: 'api.polar.sh', path: '/v1/customer-portal/license-keys/validate', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }, timeout: 10000 }, (r) => {
    let s = ''
    r.on('data', d => { s += d })
    r.on('end', () => { try { const j = JSON.parse(s); res(r.statusCode === 200 && j.status === 'granted' ? 'ok' : 'bad') } catch (e) { res('bad') } })
  })
  req.on('timeout', () => req.destroy())
  req.on('error', () => res('net'))
  req.end(body)
})
;(async () => {
  if (!vulns.length) { process.stdout.write(data.error ? 'npm audit failed: ' + (data.error.summary || data.error.code || 'unknown error') + '\n' : 'No known vulnerable npm packages. Nothing to plan.\n'); return }
  if (!key) { process.stdout.write(teaser('')); return }
  const r = await validate(key.trim())
  if (r === 'ok') process.stdout.write(full())
  else process.stdout.write(teaser(r === 'net' ? 'Could not reach the license server; check your network and try again.' : 'That key was not accepted.'))
})()
