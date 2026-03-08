# Directive: Next.js + HTML/CSS Review and Test Audit

## Goal
Audit the work produced by the `nextjs_builder` agent and verify that Next.js implementation plus HTML/CSS objectives are complete, correct, and deploy-ready for static hosting.

## Scope
- Repository under review:
  - `/Users/bensanson/code/AetherOps_V2/aetherops_website`
- Focus areas:
  - Next.js structure and static export compatibility
  - Homepage content objectives
  - HTML/CSS quality and responsiveness
  - Accessibility, SEO basics, and maintainability

## Inputs
- Builder output in the repository working tree
- Directives to validate against:
  - [nextjs_website_implementation.md](nextjs_website_implementation.md)
  - [ui_content_implementation.md](ui_content_implementation.md)
  - [aetherops_website_delivery.md](aetherops_website_delivery.md)

## Hard Constraints
- Do not run destructive commands.
- Do not rewrite architecture unless a blocker is found.
- Prefer identifying issues with precise fixes over broad refactors.

## Review Workflow

### 1) Structure and contract validation
Confirm the implementation satisfies baseline architecture:
- Next.js app exists and builds.
- Project is static-export compatible.
- No SSR-only runtime dependencies required for initial site.
- Component structure is reusable (not a single monolithic page).

### 2) Content objective validation
Verify homepage includes the required sections:
- Header/navigation
- Hero (headline, subheadline, CTA)
- Services/capabilities section
- About/trust section
- Contact/CTA section
- Footer

### 3) HTML/CSS quality validation
Audit for:
- Semantic landmarks (`header`, `main`, `footer`, `nav`).
- Mobile-first responsive layout.
- Clear spacing/typography consistency.
- Reusable style patterns/components.
- No obvious dead/duplicated styling blocks.

### 4) Accessibility and SEO baseline checks
Validate:
- Logical heading hierarchy.
- Focus-visible keyboard navigation behavior.
- Accessible labels/alt text where applicable.
- Basic metadata for homepage (title/description/open graph if implemented).

### 5) Build and test checks
Run and record:
1. Dependency install command
2. Lint command (if configured)
3. Build command
4. Static export generation command (or equivalent output process)

If any command fails, capture exact error and minimal fix path.

### 6) Regression and readiness checks
Confirm:
- No obvious broken links/routes in primary navigation.
- Static assets resolve correctly in built/exported output.
- Code organization supports future expansion without major rewrite.

## Severity Model
- **Critical**: build/export broken, missing core objective sections, or deployment-blocking issues.
- **High**: major accessibility/responsive/semantic problems likely to impact users.
- **Medium**: maintainability or quality issues that should be fixed before launch.
- **Low**: polish improvements.

## Required Output Format
Return a concise audit report with:
1. **Verdict**: `pass`, `pass-with-conditions`, or `fail`
2. **Findings by severity** (Critical -> Low), each with:
   - file/path
   - issue
   - risk
   - recommended fix
3. **Objectives checklist**:
   - mark each required homepage section as complete/incomplete
4. **Build/test summary**:
   - commands run and outcomes
5. **Go/No-Go recommendation**:
   - whether output is ready for deployment packaging

## Stop Conditions
- If Critical findings exist, mark **No-Go** and stop.
- If toolchain prerequisites are missing, provide exact setup steps and partial audit findings.

## Acceptance Criteria
- Audit explicitly confirms completion status against directive objectives.
- Build/export readiness is verified (or clearly blocked with actionable steps).
- Findings are actionable and prioritized.

## Dependencies
- [nextjs_website_implementation.md](nextjs_website_implementation.md)
- [ui_content_implementation.md](ui_content_implementation.md)
- [aetherops_website_delivery.md](aetherops_website_delivery.md)
