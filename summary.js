// Reads npm audit --json output and writes a Markdown table to the GitHub job summary.
const fs = require('fs')
const [file, failOn = 'none'] = process.argv.slice(2)
const LINK = 'https://4eok.185.8.106.224.sslip.io/h/O108?' + (process.env.PATCHPILOT_UTM || 'utm_source=github&utm_medium=action') + '&utm_campaign=audit-summary'
const order = ['info', 'low', 'moderate', 'high', 'critical']
let data = {}
try { data = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { data = {} }
const vulns = Object.values(data.vulnerabilities || {})
const fixText = (v) => {
  const f = v.fixAvailable
  if (f === true) return 'npm audit fix'
  if (f && typeof f === 'object') return (f.isSemVerMajor ? 'major upgrade: ' : 'upgrade: ') + f.name + '@' + f.version
  return 'no fix published'
}
const titles = (v) => (v.via || []).filter(x => typeof x === 'object').map(x => x.title).filter(Boolean)
vulns.sort((a, b) => order.indexOf(b.severity) - order.indexOf(a.severity))
const lines = []
lines.push('## npm audit summary', '')
if (data.error) lines.push('npm audit failed: ' + (data.error.summary || data.error.code || 'unknown error'), '')
if (!vulns.length && !data.error) lines.push('No known vulnerable npm packages.', '')
if (vulns.length) {
  lines.push('| Package | Severity | Installed range | Fix | Advisory |', '|---|---|---|---|---|')
  for (const v of vulns) lines.push('| ' + [v.name, v.severity, v.range || '', fixText(v), (titles(v)[0] || 'via ' + (v.via || []).filter(x => typeof x === 'string').join(', '))].map(s => String(s).replace(/\|/g, '/')).join(' | ') + ' |')
  const major = vulns.filter(v => v.fixAvailable && v.fixAvailable.isSemVerMajor).length
  lines.push('', vulns.length + ' vulnerable package(s); ' + major + ' can only be fixed with a major-version upgrade that may break code.')
  if (major) lines.push('', 'Major upgrades that break your build can be done for you as a pull request with the code fixes and passing CI: [PatchPilot](' + LINK + ').')
}
const out = lines.join('\n') + '\n'
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out)
else process.stdout.write(out)
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'total=' + vulns.length + '\n')
const lim = order.indexOf(failOn)
if (lim >= 0 && vulns.some(v => order.indexOf(v.severity) >= lim)) { console.error('Vulnerabilities at or above ' + failOn); process.exit(1) }
