const { spawnSync } = require("child_process");
const path = require("path");

const reqs = [
  { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
  { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
  {
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "audit_sso_config",
      arguments: {
        config: 'WantAssertionsSigned="false"\nredirect_uri: "http://app.example.com/*"\nclient_secret: "supersecret12345"\nresponse_type: "token"'
      }
    }
  },
  {
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: {
      name: "decode_audit_jwt",
      arguments: {
        token: Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url") + "." +
               Buffer.from(JSON.stringify({ sub: "user1" })).toString("base64url") + "."
      }
    }
  }
];

const res = spawnSync(process.execPath, [path.join(__dirname, "index.js")], {
  input: reqs.map(r => JSON.stringify(r)).join("\n") + "\n",
  encoding: "utf8"
});
if (res.status !== 0) {
  console.error("FAIL exit", res.status, res.stderr);
  process.exit(1);
}
const lines = res.stdout.trim().split("\n").map(l => JSON.parse(l));
if (lines.length !== 4) throw new Error("Expected 4 responses, got " + lines.length);
const r3 = JSON.parse(lines[2].result.content[0].text);
const r4 = JSON.parse(lines[3].result.content[0].text);
if (r3.findings_count < 4) throw new Error("Expected >=4 SSO findings, got " + r3.findings_count);
if (r4.issues_count < 4) throw new Error("Expected >=4 JWT issues, got " + r4.issues_count);
if (!r3.next_step.includes("/h/L108")) throw new Error("Missing L108 CTA");
console.log("PASS 4/4 JSON-RPC tests | SSO findings:", r3.findings_count, "| JWT issues:", r4.issues_count);
