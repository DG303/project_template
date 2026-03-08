# Directive: UI and Content Implementation

## Goal
Create the first visual and content layer for `aetherops.ai` that plugs directly into the Next.js implementation and is ready for static export.

## Scope
- Build homepage-first marketing site content and styling.
- Implement reusable UI primitives for future pages.
- Keep assets and styles optimized for static hosting via CloudFront.

## Inputs
- App structure and routing from [nextjs_website_implementation.md](nextjs_website_implementation.md)
- Delivery requirements from [aetherops_website_delivery.md](aetherops_website_delivery.md)

## Content Model (Initial)
- Brand/header section
- Hero section (headline, subheadline, CTA)
- Services/capabilities overview
- About/trust section
- Contact or call-to-action section
- Footer with basic legal/company links

## UI Requirements
- Mobile-first responsive layout.
- Accessible semantic HTML structure and heading order.
- Consistent spacing/typography scale.
- Reusable components for sections, buttons, cards, and navigation.
- Optimized static assets (images/icons) for fast load.

## Implementation Steps
1. Define page content structure and section ordering.
2. Implement reusable components in the Next.js codebase.
3. Apply global styles/theme tokens for color, spacing, and typography.
4. Add responsive behavior for key breakpoints.
5. Validate accessibility basics (landmarks, labels, heading order, contrast).
6. Verify final pages render correctly in exported static output.

## Acceptance Criteria
- Homepage content is complete and aligned with initial brand message.
- Layout is responsive across common viewport sizes.
- Components are reusable and cleanly organized.
- Static export output renders matching UI in browser tests.

## Future Expansion Guardrails
- Keep components modular so future app pages can reuse design system pieces.
- Avoid hard-coding page-specific logic into generic components.
- Preserve URL/content structure compatibility for future `/app/*` expansion.

## Dependencies
- [nextjs_website_implementation.md](nextjs_website_implementation.md)
- [aetherops_website_delivery.md](aetherops_website_delivery.md)
