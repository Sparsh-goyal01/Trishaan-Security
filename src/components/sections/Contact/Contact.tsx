import React, { useState } from "react";
import styles from "./Contact.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Card } from "../../ui/Card/Card";
import { Button } from "../../ui/Button/Button";
import {
  ShieldCheck,
  Send,
  RotateCcw,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";

export interface ContactProps {
  preselectedService?: string;
}

interface FormState {
  name: string;
  email: string;
  organization: string;
  phone: string;
  serviceOfInterest: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
  general?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedService = "" }) => {
  const { contact, contactSection } = siteConfig;
  const isBackendConfigured = Boolean(contact.formEndpointUrl);

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    organization: "",
    phone: "",
    serviceOfInterest: preselectedService || "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please provide your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please provide your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address (e.g., name@organization.com).";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please share a brief note on your security context or inquiry.";
    }

    // Only require consent if a real verified privacy notice URL is configured
    if (contact.privacyPolicyUrl && !formData.consent) {
      newErrors.consent = "Please acknowledge the privacy notice to proceed.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (isBackendConfigured && contact.formEndpointUrl) {
      // Real form submission to configured endpoint
      setIsSubmitting(true);
      setErrors({});
      try {
        const response = await fetch(contact.formEndpointUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            organization: formData.organization,
            phone: formData.phone,
            serviceOfInterest: formData.serviceOfInterest || "Not specified",
            message: formData.message,
            timestamp: new Date().toISOString(),
          }),
        });

        if (response.ok) {
          setSubmittedData({ ...formData });
        } else {
          setErrors({
            general: "Unable to submit inquiry at this moment. Please try again or reach out through direct channels.",
          });
        }
      } catch {
        setErrors({
          general: "Network connection error. Please verify your connection or try again later.",
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setSubmittedData({ ...formData });
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      name: "",
      email: "",
      organization: "",
      phone: "",
      serviceOfInterest: "",
      message: "",
      consent: false,
    });
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
    }
  };

  // Check if any direct contact channels have been verified & configured
  const hasConfiguredChannels = Boolean(
    contact.email ||
    contact.phone ||
    contact.whatsapp ||
    contact.officeAddress ||
    contact.businessHours ||
    contact.instagramUrl
  );

  return (
    <section id="contact" className={styles.contactSection} aria-label="Contact and Inquiries">
      <Container>
        <SectionHeading
          eyebrow={contactSection.eyebrow}
          eyebrowVariant="cyan"
          title={
            <>
              Let’s Make Your Next Move <span className="text-gradient-cyan">More Secure</span>
            </>
          }
          description={contactSection.description}
        />

        <div className={styles.contactGrid}>
          {/* Left Column: Context, Disclaimers, and Configured Channels */}
          <Card variant="glass" glow="cyan" cyberCorners className={styles.contactInfoCard}>
            <h3 className={styles.infoTitle}>Start the Conversation</h3>
            <p className={styles.infoDescription}>
              Effective security begins with a clear conversation, not technical jargon or heavy sales pressure.
            </p>

            {/* Render verified contact channels ONLY if configured */}
            {hasConfiguredChannels && (
              <div className={styles.channelsList}>
                {contact.email && (
                  <a href={`mailto:${contact.email}`} className={styles.channelItem}>
                    <Mail size={18} className={styles.channelIcon} />
                    <span>{contact.email}</span>
                  </a>
                )}
                {contact.phone && (
                  <a href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`} className={styles.channelItem}>
                    <Phone size={18} className={styles.channelIcon} />
                    <span>{contact.phone}</span>
                  </a>
                )}
                {contact.whatsapp && (
                  <a
                    href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      "Hello Trishaan Security, I would like to inquire about your cybersecurity services."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelItem}
                  >
                    <MessageSquare size={18} className={styles.channelIcon} />
                    <span>WhatsApp Inquiry</span>
                    <ExternalLink size={12} style={{ opacity: 0.6 }} />
                  </a>
                )}
                {contact.officeAddress && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${contact.officeAddress}, ${contact.cityRegion || ""}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelItem}
                  >
                    <MapPin size={18} className={styles.channelIcon} />
                    <span>
                      {contact.officeAddress}
                      {contact.cityRegion ? `, ${contact.cityRegion}` : ""}
                    </span>
                    <ExternalLink size={12} style={{ opacity: 0.6 }} />
                  </a>
                )}
                {contact.instagramUrl && (
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelItem}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.channelIcon}
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>@trishaansecurity (Instagram)</span>
                    <ExternalLink size={12} style={{ opacity: 0.6 }} />
                  </a>
                )}
                {contact.businessHours && (
                  <div className={styles.channelItem}>
                    <Clock size={18} className={styles.channelIcon} />
                    <span>{contact.businessHours}</span>
                  </div>
                )}
              </div>
            )}

            <div className={styles.infoPoints}>
              <div className={styles.infoPointItem}>
                <ShieldCheck size={20} className={styles.infoPointIcon} />
                <span>
                  <strong>Practical Discovery:</strong> Focus on your real operational priorities, systems, and workflow challenges.
                </span>
              </div>
              <div className={styles.infoPointItem}>
                <Lock size={20} className={styles.infoPointIcon} />
                <span>
                  <strong>Confidentiality Assured:</strong> All initial discussions and organizational inquiries are treated with strict professional confidentiality.
                </span>
              </div>
            </div>

            {/* Scope / Sensitive Data Disclaimer */}
            <div className={styles.scopeNotice} role="note">
              <AlertTriangle size={18} style={{ flexShrink: 0 }} />
              <span>{contactSection.scopeDisclaimer}</span>
            </div>

            {/* Direct Support Notice */}
            <div className={styles.statusNotice}>
              <strong>Direct Support:</strong> Our team is actively available via email at{" "}
              <a
                href={`mailto:${contact.email}`}
                style={{ color: "var(--color-accent-cyan)", textDecoration: "underline" }}
              >
                {contact.email}
              </a>{" "}
              and WhatsApp at{" "}
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                style={{ color: "var(--color-accent-cyan)", textDecoration: "underline" }}
              >
                {contact.phone}
              </a>
              .
            </div>
          </Card>

          {/* Right Column: Inquiry Form */}
          <Card variant="gradient" glow="none" cyberCorners className={styles.formCard}>
            {submittedData ? (
              <div
                className={`${styles.demoAlert} ${styles.demoAlertSuccess}`}
                role="status"
              >
                <div className={styles.demoAlertHeader}>
                  <CheckCircle2 size={24} />
                  <span>Message Sent to Trishaan Team</span>
                </div>

                <p className={styles.demoAlertText}>
                  Thank you for reaching out to Trishaan Security. Your message has been received by our team. We will review your inquiry and get back to you shortly at <strong>{submittedData.email}</strong>.
                </p>

                <div className={styles.demoDataPreview}>
                  <div>
                    <strong>Contact:</strong> {submittedData.name} ({submittedData.email})
                  </div>
                  {submittedData.organization && (
                    <div>
                      <strong>Organization:</strong> {submittedData.organization}
                    </div>
                  )}
                  {submittedData.phone && (
                    <div>
                      <strong>Phone:</strong> {submittedData.phone}
                    </div>
                  )}
                  {submittedData.serviceOfInterest && (
                    <div>
                      <strong>Service:</strong> {submittedData.serviceOfInterest}
                    </div>
                  )}
                  <div>
                    <strong>Message:</strong> {submittedData.message}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    iconLeft={<RotateCcw size={14} />}
                    onClick={handleReset}
                  >
                    Send Another Message
                  </Button>
                  {contact.email && (
                    <Button
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(
                        `Inquiry from ${submittedData.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone || "N/A"}\nOrganization: ${submittedData.organization || "N/A"}\nService: ${submittedData.serviceOfInterest || "N/A"}\n\nMessage:\n${submittedData.message}`
                      )}`}
                      variant="outline"
                      size="sm"
                      iconLeft={<Mail size={14} />}
                    >
                      Open in Email App
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {errors.general && (
                  <div className={styles.errorMessage} role="alert">
                    {errors.general}
                  </div>
                )}

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-name" className={styles.label}>
                      <span>
                        Full Name <span className={styles.requiredMark}>*</span>
                      </span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <span className={styles.errorMessage} role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="contact-email" className={styles.label}>
                      <span>
                        Work Email <span className={styles.requiredMark}>*</span>
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                      placeholder="jane@organization.com"
                      value={formData.email}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <span className={styles.errorMessage} role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-org" className={styles.label}>
                      <span>Organization</span>
                      <span className={styles.optionalMark}>(Optional)</span>
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      className={styles.input}
                      placeholder="Company or Institution name"
                      value={formData.organization}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="contact-phone" className={styles.label}>
                      <span>Phone Number</span>
                      <span className={styles.optionalMark}>(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      className={styles.input}
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-service" className={styles.label}>
                    <span>Service of Interest</span>
                    <span className={styles.optionalMark}>(Optional)</span>
                  </label>
                  <select
                    id="contact-service"
                    name="serviceOfInterest"
                    className={styles.select}
                    value={formData.serviceOfInterest}
                    onChange={handleChange}
                  >
                    <option value="">Select a service category...</option>
                    {siteConfig.services.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet (General discussion)</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="contact-message" className={styles.label}>
                    <span>
                      How can we help? <span className={styles.requiredMark}>*</span>
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                    placeholder="Tell us about your organization's digital environment, current security questions, or timelines..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <span className={styles.errorMessage} role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Consent checkbox rendered ONLY if a real privacy policy URL exists */}
                {contact.privacyPolicyUrl && (
                  <div className={styles.formGroup}>
                    <label className={styles.checkboxContainer}>
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className={styles.checkbox}
                      />
                      <span>
                        I acknowledge the{" "}
                        <a
                          href={contact.privacyPolicyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--color-accent-cyan)", textDecoration: "underline" }}
                        >
                          Privacy Notice
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <span className={styles.errorMessage} role="alert">
                        {errors.consent}
                      </span>
                    )}
                  </div>
                )}

                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    iconRight={<Send size={16} />}
                  >
                    {isSubmitting ? "Submitting Inquiry..." : "Send Inquiry"}
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </Container>
    </section>
  );
};
