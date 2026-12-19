# Terraform Plan Guard MCP (`terraform-plan-guard-mcp`)

Zero-dependency local stdio MCP server that audits `terraform show -json tfplan` or `terraform plan` CLI diffs before `apply` across **12 production safety rules**:

- **TFPG-001 (CRITICAL)**: Stateful DB/Storage destroy or replacement (`aws_db_instance`, `aws_rds_cluster`, `aws_dynamodb_table`, `aws_s3_bucket`, `google_sql_database_instance`, etc.)
- **TFPG-002 (CRITICAL)**: Force-replacement (`-/+`) downtime detection
- **TFPG-003 (CRITICAL)**: KMS encryption key deletion
- **TFPG-004 (HIGH)**: Core network/VPC/ALB/Route53 destructive changes
- **TFPG-005 (HIGH)**: IAM role destruction or `Action: "*"` + `Resource: "*"` wildcards
- **TFPG-006 (HIGH)**: `0.0.0.0/0` / `::/0` ingress on sensitive ports (22/3389/5432/3306/6379/27017)
- **TFPG-007 (HIGH)**: `deletion_protection = false` or `skip_final_snapshot = true`
- **TFPG-008 (HIGH)**: Public S3 bucket exposure
- **TFPG-009 (MEDIUM)**: High-cost FinOps instance spikes (`8xlarge`–`32xlarge`, `metal`, `p4d`/`p5`)
- **TFPG-010 (MEDIUM)**: High blast radius (`>= 5` resources destroyed/replaced)
- **TFPG-011 (MEDIUM)**: Plaintext AWS keys or credentials in plan output
- **TFPG-012 (LOW)**: Missing FinOps/ownership tags on new AWS resources

## Free Browser Tool

Try it locally in your browser (100% client-side):
https://qordjr2037-ctrl.github.io/patchpilot-audit-action/terraform-plan-guard/

## Automated PR Plan -> Approval -> Safe Apply

Need automated PR `terraform plan` + approval gate + S3 state lock + drift guard?
https://4eok.185.8.106.224.sslip.io/h/L113?utm_source=terraform-plan-guard-mcp&utm_medium=readme
