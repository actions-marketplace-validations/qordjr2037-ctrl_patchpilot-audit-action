# Spring Boot 2 → 3 Upgrade Lint MCP (UpgradeIt)

[![Glama MCP Server](https://glama.ai/mcp/servers/qordjr2037-ctrl/spring-boot-upgrade-mcp/badge)](https://glama.ai/mcp/servers/qordjr2037-ctrl/spring-boot-upgrade-mcp)

Local, zero-dependency stdio MCP server & browser tool that audits Spring Boot 2.x Java, `pom.xml`, `build.gradle`, `spring.factories`, and `application.yml` files against **12 Spring Boot 3 / Jakarta EE / Spring Security 6 / Java 17+ breaking changes**.

- **Free Browser Auditor (no install, shareable `#r=` reports)**: https://qordjr2037-ctrl.github.io/spring-boot-upgrade-mcp/
- **Done-For-You Spring Boot 2 → 3 Upgrade PR (UpgradeIt)**: https://4eok.185.8.106.224.sslip.io/h/L111?utm_source=spring-boot-upgrade-mcp

## 12 Migration Blocker Rules

| ID | Severity | Breaking Change |
|---|---|---|
| `SB001` | HIGH | `javax.persistence.*` → `jakarta.persistence.*` |
| `SB002` | HIGH | `javax.servlet.*` → `jakarta.servlet.*` |
| `SB003` | HIGH | `javax.validation.*` / `javax.annotation.*` → `jakarta.*` |
| `SB004` | CRITICAL | `WebSecurityConfigurerAdapter` removed → `@Bean SecurityFilterChain` |
| `SB005` | CRITICAL | `antMatchers()` / `mvcMatchers()` removed → `requestMatchers()` |
| `SB006` | CRITICAL | Spring Boot 2.x parent/plugin version in `pom.xml` / Gradle |
| `SB007` | HIGH | Java 8 / 11 target (Spring Boot 3 requires JDK 17+) |
| `SB008` | HIGH | `META-INF/spring.factories` `EnableAutoConfiguration` removed |
| `SB009` | MEDIUM | Apache HttpClient 4 (`org.apache.http.*`) → HttpClient 5 |
| `SB010` | MEDIUM | Legacy Hibernate 5 dialects (`MySQL5Dialect`, `PostgreSQL95Dialect`) |
| `SB011` | MEDIUM | Deprecated `spring.redis.*` → `spring.data.redis.*` |
| `SB012` | MEDIUM | `setUseTrailingSlashMatch(true)` deprecated in Spring MVC 6 |

## MCP Tools

1. `audit_spring_boot_upgrade(code, filename?)` — returns readiness score (0–100), line-numbered blockers, estimated manual hours, and exact fixes.
2. `estimate_migration_effort(fileCount, javaxFiles?, securityAdapters?, hasCustomStarters?)` — estimates engineer hours, cost, risk level, and step-by-step upgrade plan.

## Quick Start (Claude Desktop / Cursor / Windsurf)

Download the `.mcpb` bundle from [Releases](https://github.com/qordjr2037-ctrl/spring-boot-upgrade-mcp/releases/latest) or add to your MCP config:

```json
{
  "mcpServers": {
    "spring-boot-upgrade": {
      "command": "node",
      "args": ["/path/to/spring-boot-upgrade-mcp/index.js"]
    }
  }
}
```

## License

MIT
