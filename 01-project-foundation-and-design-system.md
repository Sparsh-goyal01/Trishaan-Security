# Prompt 1 — Trishaan Security: Project Foundation & Design System

## Role
Act as a senior product designer, brand designer, and frontend architect. Build the foundation for a polished, premium website for **Trishaan Security**, a cybersecurity startup. Work directly in the current project workspace. Do not only provide suggestions or code snippets—inspect the repository, make the changes, and verify them.

## Context and available information
The company is called **Trishaan Security**. Detailed company information is not available yet. The website is initially a client-facing presentation site and must be easy to update when verified company details become available.

The known services are:
- Security Assessments
- Cybersecurity Awareness
- Security Consulting
- Digital Security

The intended audience includes:
- Businesses and SMEs
- Industries and manufacturing
- Marble and industrial businesses
- Schools and colleges
- Healthcare organizations
- Professional services

The current brand messaging supplied for the company:
- Practical, real-world security solutions
- Clear protection without complicated jargon
- Security for businesses of different sizes
- “Security starts with understanding.”
- “Every organization has something worth protecting.”

Do not invent client names, certifications, awards, statistics, testimonials, years of experience, staff credentials, office addresses, or claims of guaranteed protection. If details are unknown, use restrained general copy or a clearly marked placeholder that can be replaced later.

## Visual references
Use the supplied reference screenshots as design inspiration, not as assets to copy literally:
- The Trishaan reference screens use teal/blue headings, pale yellow-to-blue gradient cards, simple explanatory copy, and clean business-oriented layouts.
- The Xizt reference screens use a black canvas, oversized geometric typography, neon magenta/purple 3D forms, restrained floating labels, and generous negative space.

Create a coherent Trishaan identity that combines the Xizt-inspired futuristic visual impact with the clarity and approachability of the Trishaan content. Do not reproduce the Xizt logo, brand name, exact layout, or proprietary assets.

## Preferred design direction
- Dark, near-black / charcoal background.
- White and soft-gray text for legibility.
- Electric teal or cyan as the primary brand accent, with violet/magenta as a controlled secondary glow.
- Oversized geometric hero typography; readable body typography.
- A strong hero visual: abstract digital shield, wireframe sphere, secure geometric core, or network structure. Prefer a performant CSS/SVG/canvas treatment or a locally available asset. Do not add a large dependency just for decoration.
- Subtle ambient gradients and glow, crisp borders, restrained glass/gradient cards, and generous spacing.
- Premium, technical, confident—not a generic stock-template look.
- Use the exact company name **Trishaan Security** consistently.

## First task: inspect before changing
1. Inspect the existing files, framework, package manager, and current app structure.
2. Preserve working project conventions and existing user work.
3. If the workspace is empty, choose a sensible modern frontend setup compatible with the installed environment. Prefer React + TypeScript + Vite if no framework is already established.
4. Do not replace or reset the project blindly.
5. Report any blockers only after attempting reasonable local checks.

## Implement in this phase
1. Establish or refine the project structure and reusable component conventions.
2. Define design tokens using CSS custom properties for:
   - Background and surface colors
   - Text colors
   - Brand accents and glow colors
   - Spacing scale
   - Border radius
   - Container width
   - Typography scale
   - Motion timing
3. Set up global styles, font fallbacks, responsive containers, focus states, selection styles, and reduced-motion handling.
4. Create a reusable header/navigation component with:
   - Trishaan Security wordmark treatment (text-based is acceptable until a real logo is supplied)
   - Desktop navigation
   - Mobile menu button with accessible labels and working open/close behavior
   - A “Let’s Talk” call-to-action
5. Create reusable button, section-heading, card, and container primitives.
6. Add a small central content/configuration file for editable company copy and navigation labels. Avoid scattering copy through components.
7. If the project uses a router, configure a clean home route and a not-found fallback only if appropriate for the current app.

## Quality requirements
- Responsive from small mobile screens to wide desktop displays.
- Semantic HTML and accessible interaction states.
- Keyboard-operable navigation and visible focus indicators.
- Sufficient contrast; do not sacrifice readability for neon effects.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary dependencies, dead code, placeholder links such as `href="#"`, and console errors.
- Keep components readable and maintainable.
- Do not add fake trust badges, certification logos, or fabricated business details.

## Validation
- Install dependencies only if needed and appropriate.
- Run the available lint, typecheck, build, or test commands.
- Fix errors introduced by your changes.
- If browser preview tooling is available, inspect the app at desktop and mobile widths.
- Do not claim a command passed unless you actually ran it.

## Completion response
When finished, summarize:
1. What you inspected and changed.
2. The design system and component structure created.
3. Commands run and their actual results.
4. Any decisions or missing information that should be confirmed later.

Stop after completing this foundation phase. Do not build every page in this step; the next prompt will implement the site using this foundation.
