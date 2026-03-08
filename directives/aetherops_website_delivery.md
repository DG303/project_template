# Directive: Deliver AetherOps Website (Prod)

## Goal
Deliver the first production version of `aetherops.ai` in phases, with **Terraform infrastructure first** and website implementation second.

Initial architecture:
- Next.js static export as site artifact
- S3 bucket for static hosting origin
- CloudFront distribution for global delivery + TLS
- Route 53 hosted zone for DNS
- Apex redirect to `www` (`aetherops.ai` -> `www.aetherops.ai`)

## Scope
- Environment: production only
- AWS account: `291907804730`
- AWS CLI profile: `default` (SSO-backed)
- Primary region for regional resources: `us-east-1`
- ACM certificate region: `us-east-1` (required for CloudFront)
- Current phase: infrastructure build + app/content directives
- Deferred phase: production nameserver cutover from Namecheap

## Mandatory Protection Policy
All Terraform-managed AWS resources in this delivery **must** include:
- `nuke.keep = true`

Recommended baseline tags (in addition to `nuke.keep`):
- `project = aetherops-website`
- `environment = prod`
- `managed-by = terraform`
- `owner = ben-sanson`

## Inputs Required
- Domain ownership access in Namecheap (for NS delegation/cutover)
- AWS SSO access with admin rights in account `291907804730`
- Next.js site source and build config for static export
- Terraform repo path and layout convention:
  - `/Users/bensanson/code/terraform/live-config/envs/prod`

## Outputs
- Terraform-first infrastructure directive and implementation contract
- Next.js implementation directive for static export delivery
- UI/content implementation directive for visual/content build
- Route 53 cutover runbook retained but marked deferred
- Terraform state model documented (S3 + DynamoDB locking)
- Documented handoff for future origins (API/app paths)

## Execution Flow

### 1) Write/confirm infrastructure directive (Terraform-first)
1. Use [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md) as the source of truth.
2. Confirm resource plan, tags, backend, and outputs.
3. Confirm deployment target path: `/Users/bensanson/code/terraform/live-config/envs/prod`.

### 2) Authenticate and validate AWS context
1. Run `aws sso login --profile default`.
2. Confirm caller identity is account `291907804730`.
3. Confirm region assumptions (`us-east-1`) for this initial deployment.

### 3) Provision baseline infrastructure with Terraform
Follow [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md):
1. Configure remote backend (S3 + DynamoDB lock table).
2. Create Route 53 hosted zone for `aetherops.ai`.
3. Request ACM cert (SANs include `aetherops.ai` and `www.aetherops.ai`) with DNS validation.
4. Create S3 origin bucket for static assets.
5. Create CloudFront distribution with:
   - Alias: `www.aetherops.ai`
   - HTTPS via ACM cert
   - Origin Access Control or equivalent private-origin model
6. Create redirect mechanism for apex to `www`.
7. Ensure all resources include required tags, especially `nuke.keep=true`.

### 4) Build application layer
1. Implement app structure per [nextjs_website_implementation.md](nextjs_website_implementation.md).
2. Implement visual/content layer per [ui_content_implementation.md](ui_content_implementation.md).
3. Build Next.js static export and validate output locally.

### 5) Publish static artifact
1. Upload exported artifact to the S3 origin bucket.
2. Invalidate CloudFront cache for release paths as needed.
3. Validate CloudFront distribution domain behavior before public cutover.

### 6) DNS cutover (deferred)
DNS nameserver cutover is intentionally deferred until infrastructure and site content are approved.
When ready, execute [route53_cutover_namecheap_to_aws.md](route53_cutover_namecheap_to_aws.md).

### 7) Verify production readiness
Run acceptance checks below for current phase and mark DNS checks as deferred until cutover.

## Acceptance Criteria
- `https://www.aetherops.ai` serves expected site content.
- `https://aetherops.ai` returns redirect to `https://www.aetherops.ai`.
- CloudFront certificate is valid and trusted.
- No public write access on S3 buckets.
- Terraform state is remote (S3 backend + DynamoDB lock).
- All relevant resources carry `nuke.keep=true`.
- Repeat `terraform plan` returns no unexpected drift after deployment.

## Rollback / Recovery
- If DNS cutover fails:
  - Revert Namecheap nameservers to previous provider.
  - Keep Route 53 records intact for retry.
- If deploy artifact is bad:
  - Re-upload last known good static artifact.
  - Invalidate CloudFront cache.
- If Terraform change introduces risk:
  - Revert Terraform commit in infra repo.
  - Re-apply stable state.

## Future Expansion Guardrails
- Keep a single CloudFront distribution as primary edge entrypoint.
- Reserve path patterns for future origins:
  - `/app/*` for web app
  - `/api/*` for backend/API origin
- Maintain DNS and TLS continuity to avoid client-facing domain changes later.

## Dependencies
- Terraform IaC implementation in `/Users/bensanson/code/terraform/live-config/envs/prod`
- Terraform bootstrap SOP: [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md)
- Next.js app directive: [nextjs_website_implementation.md](nextjs_website_implementation.md)
- UI/content directive: [ui_content_implementation.md](ui_content_implementation.md)
- DNS runbook (deferred): [route53_cutover_namecheap_to_aws.md](route53_cutover_namecheap_to_aws.md)
