# Directive: Next.js Website Implementation

## Goal
Implement the initial `aetherops.ai` website application using Next.js with static export output suitable for S3 + CloudFront deployment.

## Scope
- Framework: Next.js
- Rendering model: static export
- Environment target: production artifact for CloudFront origin bucket
- Integration target: Terraform-managed infra in `/Users/bensanson/code/terraform/live-config/envs/prod`

## Inputs
- Infrastructure contract from [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md)
- Delivery flow from [aetherops_website_delivery.md](aetherops_website_delivery.md)
- UI/content requirements from [ui_content_implementation.md](ui_content_implementation.md)

## Technical Requirements
- Create a standard Next.js project structure suitable for static export.
- Configure build output for static hosting.
- Keep routing/pages compatible with static export constraints.
- Ensure generated artifact can be uploaded as immutable static files.

## Implementation Steps
1. Scaffold Next.js app in this repository.
2. Configure static export build (`next build` + configured export output).
3. Create core pages and shared layout structure.
4. Add metadata and baseline SEO tags for homepage.
5. Add public assets and verify paths are export-safe.
6. Run production build and verify export artifact integrity.

## Build and Artifact Contract
- Build command produces exportable static output directory.
- Output directory contents are upload-ready for S3 origin bucket.
- No server runtime dependency is required for initial site delivery.

## Acceptance Criteria
- Project builds successfully in production mode.
- Static export output is generated without runtime server requirement.
- Core pages render correctly from exported files.
- Artifact is compatible with CloudFront + S3 origin delivery.

## Future Expansion Guardrails
- Keep app structure ready for future migration to SSR/API-backed features.
- Reserve URL structure for future app sections (`/app/*`) without breaking current static delivery.

## Dependencies
- [aetherops_website_delivery.md](aetherops_website_delivery.md)
- [terraform_aws_website_bootstrap.md](terraform_aws_website_bootstrap.md)
- [ui_content_implementation.md](ui_content_implementation.md)
