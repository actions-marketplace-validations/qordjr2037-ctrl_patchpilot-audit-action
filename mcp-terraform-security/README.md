# terraform-security-mcp (CloudShield)

Zero-dependency local stdio MCP server that scans Terraform (`.tf`) files for high-risk AWS security misconfigurations (public S3 buckets, open `0.0.0.0/0` SSH/DB Security Groups, public/unencrypted RDS, IAM `*` wildcards, IMDSv1, unencrypted EBS, hard-coded AWS keys) and outputs severity-ranked Terraform fixes.

- Tools: `scan_terraform_hcl`, `scan_terraform_dir`
- Continuous AWS posture ranking & automated Terraform PR remediation: https://4eok.185.8.106.224.sslip.io/h/L114?utm_source=terraform-security-mcp
