#!/usr/bin/env node
const { spawnSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')
const args = process.argv.slice(2)
let file = '', failOn = 'none', dir = process.cwd(), plan = false, key = process.env.PATCHPILOT_KEY || ''
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--file') file = args[++i]
  else if (args[i] === '--fail-on') failOn = args[++i]
  else if (args[i] === '--dir') dir = path.resolve(args[++i])
  else if (args[i] === '--plan') plan = true
  else if (args[i] === '--key') key = args[++i] || ''
  else if (args[i] === '-h' || args[i] === '--help') {
    process.stdout.write('Usage: npx patchpilot-audit [--dir .] [--fail-on none|low|moderate|high|critical] [--file audit.json] [--plan [--key KEY]]\n  --plan  ordered upgrade plan (npm audit fix, non-breaking installs, breaking majors, overrides); full plan needs a Pro key in PATCHPILOT_KEY or --key\n')
    process.exit(0)
  }
}
if (!file) {
  const r = spawnSync('npm', ['audit', '--json'], { cwd: dir, encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024 })
  file = path.join(os.tmpdir(), 'patchpilot-audit-' + process.pid + '.json')
  fs.writeFileSync(file, r.stdout || '{}')
}
if (plan) {
  const p = spawnSync(process.execPath, [path.join(__dirname, 'plan.js'), file, key], { stdio: 'inherit' })
  process.exit(p.status === null ? 1 : p.status)
}
const s = spawnSync(process.execPath, [path.join(__dirname, 'summary.js'), file, failOn], { stdio: 'inherit', env: Object.assign({}, process.env, { PATCHPILOT_UTM: 'utm_source=npm&utm_medium=cli' }) })
let n = 0
try { n = Object.keys(JSON.parse(fs.readFileSync(file, 'utf8')).vulnerabilities || {}).length } catch (e) {}
if (n) process.stdout.write('\nNext: npx github:qordjr2037-ctrl/patchpilot-audit-action --plan prints the order to apply these fixes.\n')
process.exit(s.status === null ? 1 : s.status)
