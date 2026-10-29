import React from "react";
import styles from "./Footer.module.css";
import { Container } from "../../ui/Container/Container";
import { siteConfig } from "../../../config/siteContent";
import { ExternalLink } from "lucide-react";

const CURRENT_YEAR = 2026;

export const Footer: React.FC = () => {
  const { company, contact, navigation } = siteConfig;

  const hasSocials = Boolean(
    contact.linkedinUrl || contact.twitterUrl || contact.githubUrl || contact.instagramUrl
  );

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.top}>
            {/* Brand Summary */}
            <div className={styles.brandInfo}>
              <div className={styles.brandHeader}>
                <span className={styles.brandName}>
                  TRISHAAN <span className={styles.brandNameAccent}>SECURITY</span>
                </span>
              </div>
              <p className={styles.brandTagline}>{company.subheading}</p>
            </div>

            {/* Navigation and Channels Column Groups */}
            <div className={styles.rightColumns}>
              {/* Site Links */}
              <div className={styles.navGroup}>
                <span className={styles.groupTitle}>Navigation</span>
                <nav className={styles.linksList} aria-label="Footer Navigation">
                  {navigation.items.map((item) => (
                    <a key={item.id} href={item.href} className={styles.link}>
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Direct Channels (Only displayed if verified) */}
              {(contact.email || contact.phone || contact.whatsapp) && (
                <div className={styles.navGroup}>
                  <span className={styles.groupTitle}>Direct Contact</span>
                  <div className={styles.linksList}>
                    {contact.email && (
                      <a href={`mailto:${contact.email}`} className={styles.link}>
                        {contact.email}
                      </a>
                    )}
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`}
                        className={styles.link}
                      >
                        {contact.phone}
                      </a>
                    )}
                    {contact.whatsapp && (
                      <a
                        href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        <span>WhatsApp</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Social Channels (Only displayed if verified) */}
              {hasSocials && (
                <div className={styles.navGroup}>
                  <span className={styles.groupTitle}>Connect</span>
                  <div className={styles.linksList}>
                    {contact.linkedinUrl && (
                      <a
                        href={contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        <span>LinkedIn</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {contact.twitterUrl && (
                      <a
                        href={contact.twitterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        <span>Twitter / X</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {contact.instagramUrl && (
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        <span>Instagram</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Copyright & Status */}
          <div className={styles.bottom}>
            <div className={styles.bottomLegal}>
              <span>
                &copy; {CURRENT_YEAR} {contact.legalBusinessName || company.name}. All rights reserved.
              </span>
              {contact.privacyPolicyUrl && (
                <a
                  href={contact.privacyPolicyUrl}
                  className={styles.link}
                  style={{ textDecoration: "underline" }}
                >
                  Privacy Policy
                </a>
              )}
            </div>

            <div className={styles.statusIndicator}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>PRACTICAL CYBERSECURITY SOLUTIONS</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};
