# Directive: Terraform Bootstrap for AetherOps Website (Prod)

## Goal
Create and apply Terraform infrastructure for the initial `aetherops.ai` production website, optimized for simplicity now and extension later.

This directive is infrastructure-first. Public nameserver cutover is a separate deferred operation.

## Target Location
Terraform implementation location (outside this repo):
- `/Users/bensanson/code/terraform/live-config/envs/prod`

This directive defines the implementation contract and run order for that location.

## Environment and AWS Context
- AWS account: `291907804730`
- AWS profile: `default`
- Region: `us-east-1`
- Domain: `aetherops.ai`
- Primary host: `www.aetherops.ai`
- Apex behavior: redirect to `www`

## Mandatory Tag Contract
Apply the following tags to **every supported resource**:
- `nuke.keep = true` (required)
- `project = aetherops-website`
- `environment = prod`
- `managed-by = terraform`
- `owner = ben-sanson`

Implementation guidance:
- Set provider-level default tags.
- Add explicit tags where resource types do not inherit defaults.
- Validate in plan output that critical resources include `nuke.keep=true`.

## Required Terraform Capabilities
- Provider constraints pinned to a stable major/minor range.
- Remote state backend in S3 with DynamoDB state lock table.
- Reusable module boundaries (at minimum: dns/cert, storage, edge).
- Variables for account/domain/region/host behavior.
- Outputs for hosted zone NS, distribution domain, certificate ARN, bucket names.

## Suggested Directory Shape (in external terraform repo)
Under `/Users/bensanson/code/terraform/live-config/envs/prod`:
- `main.tf`
- `providers.tf`
- `variables.tf`
- `outputs.tf`
- `versions.tf`
- `backend.hcl` (or equivalent backend config strategy)
- `terraform.tfvars` (non-secret env-specific values)
- Optional module folders:
  - `modules/website_dns_cert`
  - `modules/website_static_origin`
  - `modules/website_cloudfront`

## Resource Plan

### 1) State Backend
- S3 bucket for Terraform state (versioning enabled).
- DynamoDB table for state locking.
- Backend config references these resources.

### 2) DNS and Certificate
- Route 53 public hosted zone for `aetherops.ai`.
- ACM certificate in `us-east-1` including:
  - `aetherops.ai`
  - `www.aetherops.ai`
- DNS validation records in Route 53.

### 3) Static Origin
- S3 bucket for website artifacts.
- Private origin strategy using CloudFront OAC (preferred).
- Optional separate logs bucket for CloudFront access logs.

### 4) CloudFront
- Distribution with alias `www.aetherops.ai`.
- Default root object `index.html`.
- HTTPS only viewer policy.
- Reasonable managed cache/origin request policies for static assets.

### 5) Apex Redirect
Choose one deterministic mechanism and keep it documented:
- Secondary redirect distribution for `aetherops.ai`, or
- Alternate route using S3 website redirect endpoint if operationally preferred.

Output must always be: apex requests redirect to `https://www.aetherops.ai`.

## Deployment Workflow
1. `aws sso login --profile default`
2. `terraform init` with remote backend config
3. `terraform plan` (validate tags, cert/DNS resources, aliases)
4. `terraform apply`
5. Capture outputs needed for DNS cutover and app deploy.

## Validation Checklist
- Plan/apply target correct account (`291907804730`).
- ACM cert is in `us-east-1` and issued.
- `www` CloudFront alias works over HTTPS.
- Apex redirect behavior is correct.
- State lock works (DynamoDB lock observed during apply).
- Required tag `nuke.keep=true` is present on managed resources.

## Failure Modes and Mitigations
- Certificate not issuing:
  - Verify Route 53 validation records and propagation.
- CloudFront alias/cert mismatch:
  - Verify SAN coverage and distribution alias configuration.
- State lock issues:
  - Verify DynamoDB table name/permissions and backend config.
- Missing `nuke.keep` tags:
  - Block apply until tag coverage is fixed.

## Handoff Contract to Website Delivery
After Terraform bootstrap is complete, pass the following to deployment operator:
- CloudFront distribution ID + domain
- S3 artifact bucket name
- Route 53 hosted zone NS records
- Confirmed redirect strategy for apex -> `www`

Then continue with:
- [aetherops_website_delivery.md](aetherops_website_delivery.md)
- [nextjs_website_implementation.md](nextjs_website_implementation.md)
- [ui_content_implementation.md](ui_content_implementation.md)

Run DNS cutover only when explicitly approved using [route53_cutover_namecheap_to_aws.md](route53_cutover_namecheap_to_aws.md).
