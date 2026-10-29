# Prompt 2 — Build the Trishaan Security Website

## Role
Continue as the lead frontend engineer and product designer. Read `01-project-foundation-and-design-system.md` for project context and inspect the actual code before editing. Build the working website in the current workspace—do not return a plan instead of implementation.

## Company and content facts
Company: **Trishaan Security**

Known services:
1. Security Assessments — systematically identify vulnerabilities, weaknesses, and security gaps across relevant systems, applications, networks, and infrastructure.
2. Cybersecurity Awareness — practical training to help employees recognize phishing, social engineering, suspicious activity, and common digital threats.
3. Security Consulting — practical guidance and tailored roadmaps to help organizations improve security and work toward relevant compliance requirements.
4. Digital Security — help organizations protect systems, data, cloud environments, and operations against unauthorized access, data leaks, and disruption.

Known audiences:
- Businesses & SMEs
- Industries & Manufacturing
- Marble & Industrial Businesses
- Schools & Colleges
- Healthcare Organizations
- Professional Services

Messaging themes:
- Real-world, practical security solutions
- Clear protection without complicated jargon
- Security should be relevant to organizations of different sizes
- “Security starts with understanding.”
- “Every organization has something worth protecting.”

Important: these are the only supplied business facts. Do not invent specific technology partnerships, security certifications, customer logos, client outcomes, team biographies, numerical results, legal guarantees, or company history. Phrase services accurately and avoid absolute promises like “100% secure.”

## Goal
Build a complete, polished, responsive, single-page marketing website that can be shown to prospective clients even while company information is still being collected. Make the site feel like a real brand, not a starter template.

## Required page structure

### 1. Header
- Text-based or existing supplied logo treatment for Trishaan Security.
- Minimal navigation links that scroll to real sections: Services, Industries, Approach, Contact.
- Primary “Let’s Talk” CTA that moves to the contact section or opens the actual configured contact method.
- Mobile navigation that works with keyboard and touch.

### 2. Hero
Create a visually striking, near-black hero with:
- A short eyebrow such as “CYBERSECURITY, MADE PRACTICAL”.
- A large, distinctive headline. Suggested direction: **“Protect what moves you forward.”** You may improve this while keeping it credible.
- Brief subheading explaining that Trishaan Security helps organizations understand risk and strengthen their digital security through practical assessments, awareness, consulting, and protection.
- Primary CTA: “Discuss Your Security”
- Secondary CTA: “Explore Services”
- A visually central abstract 3D-style digital shield / glowing wireframe sphere / geometric security core. Use CSS, SVG, canvas, or an available lightweight asset; avoid large libraries unless already installed.
- Optional floating labels for concepts such as “Risk Visibility”, “Security Readiness”, or “Digital Resilience”. These must be clearly conceptual, not falsely presented as live monitoring or real technical integrations.

### 3. Trust-through-clarity / principles section
Present the three core principles from the supplied material:
- **Practical Security Solutions** — “Effective protection tailored to real-world needs and day-to-day operations.”
- **Clear, Understandable Guidance** — “Straightforward explanations that make complex security topics easier to act on.”
- **Security for Every Business** — “Security planning should reflect each organization’s size, needs, and risk profile.”

Use attractive gradient cards or dark cards with subtle cyan/violet accents. Avoid claiming that any organization is already protected by Trishaan.

### 4. Services
Create four service cards:
- Security Assessments
- Cybersecurity Awareness
- Security Consulting
- Digital Security

Each card should include:
- A concise description based on the known facts above.
- A simple consistent icon treatment (inline SVG or an already available icon library).
- A meaningful CTA that leads to the contact section and, if possible, preselects or includes the service name in the contact form.
- Keyboard-accessible hover/focus states.

### 5. Industries
Create six industry cards:
- Businesses & SMEs
- Industries & Manufacturing
- Marble & Industrial Businesses
- Schools & Colleges
- Healthcare Organizations
- Professional Services

Use subtle line icons or abstract geometric illustrations. Keep the descriptions general and relevant. Do not imply a specialized track record in any industry unless the company confirms it.

### 6. Approach / how we work
Create a clear, editable three- or four-step process. Suggested wording:
1. Understand — learn about the organization, its environment, and priorities.
2. Assess — identify relevant risks, gaps, and improvement opportunities.
3. Prioritize — explain findings in plain language and help plan next steps.
4. Improve — support practical security improvements and awareness.

Present this as a proposed service approach, not a verified proprietary methodology. Keep it easy to change later.

### 7. Closing CTA
Use a bold, high-contrast section with the supplied message:
**“Every organization has something worth protecting.”**
Add a CTA to start a conversation.

### 8. Contact section and footer
Create a functional contact section appropriate for a prototype:
- Name
- Work email
- Organization (optional)
- Service of interest (optional select)
- Message
- Clear submit state and validation
- Accessible labels and error messages

Do not fake successful delivery. If no backend/email integration is configured, implement client-side validation and a transparent demo state explaining that the form is not yet connected, or use an existing project-supported form integration if configured. Do not claim a message was sent when it was not.

Do not invent a phone number, email address, office address, or social profile. Put contact details in one configuration file with clearly documented placeholders, and hide absent details from the public interface. The contact CTA may point to the form.

Footer should include the company name, section links, a concise general statement, and a copyright year generated dynamically. Do not invent legal policies; if privacy/terms pages are not implemented, do not add dead links.

## Interaction and motion
- Smooth anchor navigation where appropriate.
- Subtle section reveal and card hover animations.
- Small pointer/scroll effects only if they do not hurt performance or accessibility.
- Avoid excessive animation and avoid autoplay audio/video.
- Respect `prefers-reduced-motion`.
- Make all buttons, links, menu controls, and form states actually work.

## Responsive and visual QA
- Design mobile-first; check narrow phones, tablets, laptops, and large displays.
- Ensure no horizontal overflow, clipped headings, overlapping hero graphics, or unreadable cards.
- Use `clamp()` and flexible grid layouts where appropriate.
- Make the main content readable with sensible max-widths and line lengths.
- Maintain consistent spacing, radii, icon sizing, and typography.
- Optimize any local visual assets and avoid remote dependencies that may fail in the demo environment.
- The website should remain attractive if external fonts or remote imagery fail.

## Implementation constraints
- Preserve the foundation from Prompt 1 and adapt to the existing framework.
- Keep content separate from layout so future company facts can be updated quickly.
- Prefer small reusable components over one enormous component.
- Do not add fake dashboards, fake scan results, simulated threat alerts presented as real, or fake cloud provider partnerships.
- Do not copy the Xizt branding or use its name in the final website.
- Do not add a blog, CMS, authentication, database, or backend unless the existing project already includes one or it is clearly required.
- Use no invented contact details.

## Verification
1. Run available lint, typecheck, test, and production build commands.
2. Fix errors caused by your changes.
3. If browser preview tools exist, inspect the homepage on desktop and mobile.
4. Check all navigation anchors, CTAs, menu states, form validation, focus styles, and reduced-motion behavior.
5. Check the browser console for errors if browser tools are available.
6. Clearly state any form/backend limitation rather than disguising it.

## Completion response
Summarize the implemented sections, notable interactions, files changed, checks actually run, and anything that still needs real company input. Stop after the site is implemented; Prompt 3 will perform a separate review and polish pass.
