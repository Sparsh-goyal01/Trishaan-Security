# Prompt 3 — Trishaan Security: Contact Details, Lead Generation, Quality Review & Launch Readiness

## Role
Act as a senior frontend engineer, UX designer, accessibility specialist, and website launch reviewer. Work directly in the existing Trishaan Security project. Inspect the actual implementation, then improve it in place. Do not only provide advice or code snippets—make the changes and verify them.

## Context
Trishaan Security is a cybersecurity startup. The website is intended for client demonstrations and should be ready for real company details to be added later.

Known services:
- Security Assessments
- Cybersecurity Awareness
- Security Consulting
- Digital Security

Known audiences:
- Businesses & SMEs
- Industries & Manufacturing
- Marble & Industrial Businesses
- Schools & Colleges
- Healthcare Organizations
- Professional Services

Keep the existing visual identity: near-black background, white typography, cyan/teal accents, restrained neon purple/magenta glow, futuristic security visuals, and clean responsive cards. Preserve working components and avoid a needless redesign.

## Most important objective
Make it easy for a prospective client to understand what Trishaan Security does and contact the company. Add a complete, professional contact experience, but **do not invent real contact details**. The owner has not yet supplied the final email address, phone number, WhatsApp number, office address, social links, or legal business details.

Use a centralized configuration file for company/contact details so they can be changed in one place later. If the project already has a content/config file, extend it rather than creating competing sources of truth.

---

## 1. Contact details and configuration

Create or update a clearly named configuration module, for example `src/config/site.ts`, `src/data/siteConfig.ts`, or a suitable equivalent for the existing framework.

Include editable fields for:
- Company display name: `Trishaan Security`
- Short tagline
- Public contact email
- Public phone number
- WhatsApp number (international format, digits only for the URL)
- Office address (optional)
- City/region/country (optional)
- Business hours (optional)
- LinkedIn URL (optional)
- Other social URLs (optional)
- Contact form delivery status/provider
- Optional privacy policy URL
- Optional business registration/legal name only if later provided

**Do not fill unknown values with made-up data.** Use empty strings, `null`, or clearly documented unset values. Hide missing contact methods from the public UI; never display placeholders such as `hello@example.com`, fake phone numbers, fake addresses, or broken social links. Add comments explaining where the owner should enter verified information.

Make the site display only configured and valid contact channels. If the email is not set, do not show a dead `mailto:` link. If WhatsApp or phone is not set, do not show a button for it. Do not render social icons that lead nowhere.

## 2. Contact section design

Upgrade the contact section into a polished lead-generation area consistent with the existing dark cyber design.

Suggested headline:
**“Let’s make your next move more secure.”**

Suggested supporting copy:
“Tell us a little about your organization and what you want to protect. The Trishaan Security team can use this information to understand your needs and discuss possible next steps.”

Build a responsive two-column layout on desktop and a clean stacked layout on mobile:
- Left side: headline, brief supportive copy, configured contact methods, and optional business hours/address only when supplied.
- Right side: a contact form in a visually clear card.

Include these form fields:
1. Full name — required
2. Work email — required
3. Organization — optional
4. Phone number — optional
5. Service of interest — optional select:
   - Security Assessments
   - Cybersecurity Awareness
   - Security Consulting
   - Digital Security
   - Not sure yet
6. Message — required
7. A consent checkbox for the privacy notice only if a real privacy policy/notice is available. Do not invent a policy URL or pretend a policy exists.

Requirements:
- Use explicit, visible labels (not placeholder-only labels).
- Validate required fields and email format.
- Show helpful, accessible inline errors and an appropriate success/error status.
- Preserve the user's input if submission fails.
- Make all controls keyboard accessible and show focus states.
- Provide a clear submit button such as “Send Inquiry”.
- Include a short note explaining what information the form asks for.
- Do not request passwords, credentials, security keys, sensitive incident evidence, or confidential system details through this general marketing form.
- Do not imply the form is monitored 24/7 or that an emergency response service exists.

## 3. Make form behavior honest and real

Inspect the existing project to see whether a backend or form service is already configured.

### If a real backend/form provider is already configured
- Integrate with the existing service using its documented project conventions.
- Keep secrets on the server or in environment variables; never put secret API keys in frontend code.
- Handle loading, success, failure, and retry states.
- Do not log submitted personal data to the browser console.
- Use server-side validation and basic abuse protection where supported.
- Document any required environment variables using safe example names, but do not write real secrets into the repository.

### If no real delivery service is configured
- Do not fake a successful submission.
- Do not show “Message sent successfully” unless a message was actually delivered or accepted by a configured service.
- Keep the form's validation working, but clearly label the form as a demo/not connected and explain that inquiries cannot yet be delivered.
- Implement a clean integration boundary so a real service can be added later without rewriting the UI.
- Document the exact steps needed to connect the form.
- Do not use a `mailto:` link as if it were a reliable form backend. A mailto fallback may be offered only when a verified public email has been configured, and it must be clearly presented as opening the visitor's email app.

## 4. Add useful contact shortcuts and CTAs

- Make all “Let’s Talk”, “Discuss Your Security”, “Contact”, and service-card CTAs lead to the contact section.
- Where practical, selecting a service card should preselect the corresponding service in the form, without breaking keyboard or direct navigation behavior.
- If a verified email exists, show a working email link.
- If a verified phone number exists, show a working `tel:` link.
- If a verified WhatsApp number exists, show a working WhatsApp link with a short prefilled message, properly URL-encoded.
- If a verified office address exists, display it as text; add a map link only when the address is real and the destination URL is verified.
- Do not invent opening hours, emergency phone numbers, social profiles, office locations, or response-time promises.
- Avoid intrusive popups or aggressive lead capture.

## 5. Footer and essential business information

Improve the footer to include, where applicable:
- Trishaan Security wordmark/name
- A concise, credible company description
- Navigation links to Services, Industries, Approach, and Contact
- Configured contact channels only
- Configured social links only
- Dynamically generated current year
- Privacy Policy / Terms links only if actual pages or verified URLs exist

If legal pages are not yet available, do not create fake legal assurances. Instead, add a launch checklist to the README noting that the owner should obtain suitable privacy/legal text before collecting real inquiries. Do not present generated placeholder legal copy as legal advice or as an approved company policy.

## 6. Add a clear “About / Our Approach” trust section if missing

If the existing website does not already have an adequate approach section, ensure it explains a simple, practical process such as:
1. Understand the organization and its priorities.
2. Assess relevant security risks and gaps.
3. Prioritize recommendations in clear language.
4. Plan practical improvements.

Present this as a proposed general approach, not a verified proprietary framework. Do not invent employee biographies, years of experience, certifications, partnerships, or client outcomes.

## 7. Add essential trust and conversion improvements

Review and improve the following where needed:
- Clear service descriptions that explain outcomes without guaranteeing protection.
- Consistent CTA labels and destinations.
- A useful contact prompt at the end of key sections.
- Professional empty states for details that are not yet supplied.
- A consistent brand favicon only if a suitable asset can be made from the current brand treatment.
- Descriptive page title and meta description.
- Viewport and theme-color metadata.
- Open Graph metadata only when there is a suitable actual image.
- Descriptive headings and link text.
- No fake reviews, client logos, certifications, awards, numerical claims, compliance badges, or security statistics.
- No fake live dashboards, fake threat alerts, or implied real-time monitoring.
- No unsupported “100% secure”, “guaranteed protection”, or similar absolute claims.

## 8. Privacy and security basics

- Do not commit secrets, API keys, or credentials.
- Do not add third-party analytics/tracking unless the project already requires it and the owner has approved it.
- Do not collect unnecessary personal data.
- Do not log contact form contents.
- Use safe external-link attributes when opening new tabs.
- If a real form endpoint is configured, validate data on the server and consider rate limiting or spam protection.
- Do not claim regulatory compliance without evidence.
- Do not ask visitors to send sensitive technical details through the general contact form.

## 9. Visual, responsive, and accessibility review

Inspect the actual running website and correct issues rather than only listing them.

Check representative widths:
- 320–375 px phones
- 390–430 px phones
- Tablet
- 1280 px desktop
- Wide desktop

Check:
- No horizontal overflow, clipped headings, overlapping visuals, or unusable form layouts.
- Header and mobile menu work with mouse, touch, and keyboard.
- All buttons and anchors lead somewhere meaningful.
- Visible focus indicators.
- Semantic landmarks and sensible heading hierarchy.
- Explicit form labels and accessible validation/status messages.
- Contrast on muted text, gradient cards, and small labels.
- Reduced-motion support.
- Adequate touch targets.
- Decorative visuals do not block clicks.
- Animations do not cause excessive motion or distract from form completion.

Preserve the established Trishaan look; do not redesign the entire site without a concrete reason.

## 10. README and owner handoff

Create or update `README.md` with:
- How to install dependencies
- How to run the development server
- How to build the production site
- Where to edit hero copy, services, industries, and approach content
- Where to update the company name and tagline
- Where to enter the verified business email, phone, WhatsApp, address, hours, and social links
- How to connect the contact form to a real delivery service
- The current contact form status: connected or demo-only
- Any required environment variables (names/examples only; no real secrets)
- Deployment notes relevant to the existing stack

Also add a clearly labeled **“Company information needed before launch”** checklist. Include:
- Approved logo/brand assets, if available
- Official public email address
- Phone number, if the company wants to publish one
- WhatsApp business number, if applicable
- Office address/location, if it should be public
- Business hours and expected response time, only if confirmed
- Approved service scope and wording
- Verified credentials/certifications, if any
- Approved social profile URLs
- Privacy notice/policy and any relevant legal requirements for collecting inquiries
- Contact form delivery destination/provider
- Real case studies or client testimonials only if permission and evidence are available

Do not block the website from building just because some of these details are unknown.

## 11. Run checks and verify

1. Inspect the project structure and existing implementation first.
2. Make targeted improvements directly in the project.
3. Run available lint, typecheck, test, and production build commands.
4. Fix errors introduced by your changes.
5. If browser preview tools are available, inspect desktop and mobile layouts.
6. Test navigation, service CTAs, contact shortcuts, form validation, and honest submission states.
7. Check the browser console if available.
8. Do not claim that the form is connected, that emails are delivered, or that the site is deployed unless you have verified those facts.
9. If a check cannot be run, state why and do not pretend it passed.

## Definition of done
The website is ready for a client-facing concept demonstration when:
- The contact section looks polished and works responsively.
- Contact methods are driven by a central configuration and absent details are hidden.
- The form validates correctly and clearly communicates whether it can actually deliver inquiries.
- All CTAs and navigation work.
- No fake company information or contact details are visible.
- The README explains how to run and update the website.
- The launch checklist identifies missing real-world company details.
- Available production checks pass, or any blockers are clearly reported.

## Final response
Summarize:
1. Contact features and other improvements implemented.
2. Files created or modified.
3. Actual checks run and their results.
4. Whether the contact form is genuinely connected or demo-only.
5. Exact company details still needed before launch.
6. Any remaining blockers.

Do not claim deployment or successful message delivery unless verified.
