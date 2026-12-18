#!/usr/bin/env node
const { spawnSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')
const args = process.argv.slice(2)
let file = '', failOn = 'none', dir = process.cwd()
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--file') file = args[++i]
  else if (args[i] === '--fail-on') failOn = args[++i]
  else if (args[i] === '--dir') dir = path.resolve(args[++i])
  else if (args[i] === '-h' || args[i] === '--help') {
    process.stdout.write('Usage: npx patchpilot-audit [--dir .] [--fail-on none|low|moderate|high|critical] [--file audit.json]\n')
    process.exit(0)
  }
}
if (!file) {
  const r = spawnSync('npm', ['audit', '--json'], { cwd: dir, encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024 })
  file = path.join(os.tmpdir(), 'patchpilot-audit-' + process.pid + '.json')
  fs.writeFileSync(file, r.stdout || '{}')
}
const s = spawnSync(process.execPath, [path.join(__dirname, 'summary.js'), file, failOn], { stdio: 'inherit', env: Object.assign({}, process.env, { PATCHPILOT_UTM: 'utm_source=npm&utm_medium=cli' }) })
process.exit(s.status === null ? 1 : s.status)
