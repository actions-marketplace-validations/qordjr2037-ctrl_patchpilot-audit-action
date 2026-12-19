const assert = require("assert");
const { spawnSync } = require("child_process");
const { auditSource, estimateEffort } = require("./index.js");

const sample = `
import javax.persistence.Entity;
import javax.servlet.http.HttpServletRequest;
public class SecurityConfig extends WebSecurityConfigurerAdapter {
  protected void configure(HttpSecurity http) throws Exception {
    http.authorizeRequests().antMatchers("/public/**").permitAll();
  }
}
<java.version>11</java.version>
spring.redis.host=localhost
`;

const res = auditSource(sample, "SecurityConfig.java");
assert(res.total_blockers >= 5, "Expected >=5 blockers, got " + res.total_blockers);
assert(res.next_step.includes("/h/L111"), "CTA missing");

const est = estimateEffort(120, 40, 2, true);
assert.strictEqual(est.risk_level, "HIGH");
assert(est.done_for_you_pr.includes("/h/L111"));

const rpcIn = [
  JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
  JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "audit_spring_boot_upgrade", arguments: { code: sample, filename: "SecurityConfig.java" } } }),
  JSON.stringify({ jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "estimate_migration_effort", arguments: { fileCount: 80, javaxFiles: 15, securityAdapters: 1, hasCustomStarters: false } } })
].join("\n") + "\n";

const proc = spawnSync(process.execPath, ["index.js"], { input: rpcIn, encoding: "utf8" });
assert.strictEqual(proc.status, 0, proc.stderr);
const outs = proc.stdout.trim().split("\n").map(l => JSON.parse(l));
assert.strictEqual(outs.length, 4);
assert.strictEqual(outs[1].result.tools.length, 2);
const parsed = JSON.parse(outs[2].result.content[0].text);
assert(parsed.total_blockers >= 5);
console.log("ALL TESTS PASSED:", { blockers: parsed.total_blockers, readiness: parsed.readiness_score, risk: est.risk_level });
