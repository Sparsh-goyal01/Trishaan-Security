import React from "react";
import styles from "./ClosingCta.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { Button } from "../../ui/Button/Button";
import { Badge } from "../../ui/Badge/Badge";
import { ArrowRight, Shield } from "lucide-react";

export const ClosingCta: React.FC = () => {
  const { closingCta } = siteConfig;

  return (
    <section className={styles.closingSection} aria-label="Call to Action">
      <Container>
        <div className={styles.closingCard}>
          <Badge variant="cyan" hasDot>
            {closingCta.eyebrow}
          </Badge>

          <h2 className={styles.headline}>
            “{closingCta.headline}”
          </h2>

          <p className={styles.subheading}>{closingCta.subheading}</p>

          <div className={styles.actionRow}>
            <Button
              href={closingCta.buttonHref}
              variant="primary"
              size="lg"
              iconRight={<ArrowRight size={18} />}
            >
              {closingCta.buttonLabel}
            </Button>
            <Button
              href="#services"
              variant="outline"
              size="lg"
              iconLeft={<Shield size={18} />}
            >
              Review Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
