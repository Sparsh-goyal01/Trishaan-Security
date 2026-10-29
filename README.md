# Trishaan Security — Website

Modern, responsive client presentation website for **Trishaan Security**, a cybersecurity startup providing practical, real-world security solutions.

Built with **React 19 + TypeScript + Vite + Vanilla CSS Modules**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Generates an optimized static bundle in the `dist/` directory ready to deploy to any modern static hosting service (Cloudflare Pages, Vercel, Netlify, AWS S3 / CloudFront, Firebase Hosting, etc.).

### 4. Run Linter
```bash
npm run lint
```
Uses `oxlint` for high-speed static code analysis.

---

## 🛠️ Content & Configuration Guide

All customer-facing text, services, target sectors, approach steps, and contact channels are centralized in a single file:
👉 **[`src/config/siteContent.ts`](file:///c:/Users/lenovo/Desktop/Trishaan/src/config/siteContent.ts)**

### Updating Company Branding
Open `src/config/siteContent.ts` and edit the `company` section:
```typescript
company: {
  name: "Trishaan Security",
  tagline: "Practical, real-world security solutions",
  subheading: "...",
  statusBadge: "CYBERSECURITY, MADE PRACTICAL",
}
```

### Entering Verified Contact Details
In `src/config/siteContent.ts`, locate the `contact` block:
```typescript
contact: {
  email: "hello@trishaansecurity.com",          // Official business email (or null)
  phone: "+1 (555) 019-2834",                   // Official telephone (or null)
  whatsapp: "15550192834",                      // WhatsApp international digits only (or null)
  officeAddress: "Suite 400, Tech Park",        // Physical address (or null)
  cityRegion: "Austin, Texas, USA",             // City & region (or null)
  businessHours: "Mon - Fri, 9:00 AM - 6:00 PM",// Operating hours (or null)
  linkedinUrl: "https://linkedin.com/company/..",// Verified LinkedIn URL (or null)
  twitterUrl: null,                             // Verified Twitter/X URL (or null)
  githubUrl: null,                              // Verified GitHub URL (or null)
  privacyPolicyUrl: null,                       // URL to real privacy notice (or null)
  legalBusinessName: null,                      // Legal registered entity name (or null)
}
```
> **Important Privacy & Trust Rule**: Any field left as `null` is automatically and cleanly omitted from the public user interface. Do not enter fake placeholders (e.g. `test@example.com` or fake telephone numbers).

---

## 📬 Contact Form & Backend Delivery

### Current Status: **Demonstration Mode (Ready for Backend)**
- The contact form is fully implemented with strict client-side validation for required fields, work email format, and optional service selection.
- In demonstration mode, when a visitor submits the form, it displays an honest verification confirmation without falsely claiming an email was sent.

### Connecting to a Real Form Provider or Backend API
The form is wired to automatically use `VITE_CONTACT_FORM_ENDPOINT` from environment variables.

1. Create a `.env.local` file in the project root (see `.env.example`):
   ```env
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
   *(Or point to your own REST endpoint, Resend webhook, AWS Lambda, or Formkeep).*

2. When `VITE_CONTACT_FORM_ENDPOINT` is present, the form automatically executes a real `POST` request with JSON payload:
   ```json
   {
     "name": "Jane Doe",
     "email": "jane@company.com",
     "organization": "Acme Corp",
     "phone": "+1 555-0123",
     "serviceOfInterest": "Security Assessments",
     "message": "...",
     "timestamp": "2026-10-29T..."
   }
   ```
   It handles loading states, error retries, and genuine success notifications.

---

## 📋 Company Information Needed Before Launch

Before launching the website to public production traffic, confirm the following items:

- [x] **Official Contact Email**: Configured as `trishaanSecurity@gmail.com`.
- [x] **Official Phone Number**: Configured as `+91 8769312344`.
- [x] **WhatsApp Business Account**: Configured as `+91 8769312344` (`https://wa.me/918769312344`).
- [x] **Office Location / City**: Configured as `Near Science Point, Kishangarh, Ajmer, Rajasthan`.
- [x] **Official Social Links**: Configured Instagram (`https://www.instagram.com/trishaansecurity`).
- [ ] **Business Hours** *(Optional)*: Stated hours of operation and general inquiry response times.
- [ ] **Approved Brand Assets / Logo**: Final vector or raster logo to replace the vector wordmark if desired.
- [ ] **Form Backend Service**: Select and configure the form delivery service (e.g. Formspree, Resend, or custom API via `VITE_CONTACT_FORM_ENDPOINT`).
- [ ] **Privacy Notice / Policy**: Publish a legitimate privacy policy covering inquiry submission data handling.
- [ ] **Custom Domain & DNS**: Configure DNS records and SSL certificate (e.g., Cloudflare, Vercel, Netlify).

---

## 🎨 Visual Identity & Styling
- **Aesthetic**: Futuristic cybersecurity dark canvas with electric cyan (`#00F0FF`) and magenta (`#D946EF`) lighting.
- **Design Tokens**: Configured in [`src/styles/tokens.css`](file:///c:/Users/lenovo/Desktop/Trishaan/src/styles/tokens.css).
- **Typography**: Google Fonts Outfit (headings), Plus Jakarta Sans (body), and JetBrains Mono (tech chips).
- **Accessibility**: High-contrast ratios, visible `:focus-visible` rings, semantic landmarks, and full `@media (prefers-reduced-motion: reduce)` support.
