# Directive: Terraform Infrastructure Review and Audit

## Goal
Perform a structured review of Terraform infrastructure code before any `apply`, focusing on safety, correctness, security, tag compliance, and operational readiness.

## Scope
- Target code location:
  - `/Users/bensanson/code/terraform/live-config/envs/prod`
- Environment: production
- AWS account: `291907804730`
- Profile: `default`
- Region: `us-east-1`
- Architecture focus: Route 53 + ACM + S3 + CloudFront static website foundation

## Mandatory Policy Checks
- `nuke.keep=true` is present on all supported resources.
- Baseline tags are consistently applied:
  - `project=aetherops-website`
  - `environment=prod`
  - `managed-by=terraform`
  - `owner=ben-sanson`

If tag policy fails, review result is **fail** and code must be corrected before approval.

## Inputs
- Terraform source in `/Users/bensanson/code/terraform/live-config/envs/prod`
- Related directives:
  - [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md)
  - [aetherops_website_delivery.md](aetherops_website_delivery.md)

## Review Workflow

### 1) Static quality checks
Run:
1. `terraform fmt -recursive` (or verify formatting)
2. `terraform validate`

Record all failures with file paths and exact error summaries.

### 2) Plan-level safety checks
Run `terraform plan` (without apply) and audit for:
- Correct account/region targeting.
- Unexpected create/destroy/replacement actions.
- Drift indicators or accidental resource renames.
- Any resources missing required tags.

### 3) Resource correctness checks
Validate intended behavior:
- ACM certificate in `us-east-1` for CloudFront.
- Cert SAN coverage for `aetherops.ai` and `www.aetherops.ai`.
- Route 53 zone/resources present for AWS-side DNS readiness.
- CloudFront aliases/cert linkage are consistent.
- S3 origin access model is private (OAC preferred), no public write.
- Apex redirect logic is deterministic on AWS side if implemented.

### 4) Security and operations checks
Audit:
- Encryption and versioning on state/artifact buckets where expected.
- Terraform backend uses S3 + DynamoDB lock strategy.
- Outputs contain necessary handoff values but do not expose secrets.
- Least-privilege assumptions are documented if broad permissions are used.

### 5) Future extensibility checks
Ensure code does not block:
- Later `/app/*` and `/api/*` path-based CloudFront origin expansion.
- Adding staged environments with minimal refactor.

## Severity Model
- **Critical**: security/safety blockers, destructive misconfigurations, wrong account/region, missing required tag policy.
- **High**: likely production-impact issues or broken core behavior.
- **Medium**: maintainability or reliability concerns that should be fixed before launch.
- **Low**: polish or consistency improvements.

## Required Output Format
Produce a concise audit report with:
1. **Verdict**: `pass`, `pass-with-conditions`, or `fail`
2. **Findings by severity** (Critical -> Low), each with:
   - file/path
   - issue
   - risk
   - recommended fix
3. **Tag policy summary**:
   - explicit confirmation of `nuke.keep=true` coverage
4. **Plan summary**:
   - resources to create/update/destroy (high-level)
5. **Go/No-Go recommendation** for `terraform apply`

## Stop Conditions
- If any Critical finding exists, stop and mark as **No-Go**.
- Do not execute `terraform apply` under this directive.

## Acceptance Criteria
- Report is complete and traceable to actual code/plan evidence.
- Tag policy compliance is explicitly verified.
- No unresolved Critical findings remain for approval path.

## Dependencies
- [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md)
- [aetherops_website_delivery.md](aetherops_website_delivery.md)
