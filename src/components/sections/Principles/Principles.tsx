import React from "react";
import styles from "./Principles.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Card } from "../../ui/Card/Card";
import { ShieldCheck, Eye, Layers } from "lucide-react";

export const Principles: React.FC = () => {
  const icons = [
    <ShieldCheck key="shield" size={24} />,
    <Eye key="eye" size={24} />,
    <Layers key="layers" size={24} />,
  ];

  return (
    <section className={styles.principlesSection} aria-label="Foundational Security Principles">
      <Container>
        <SectionHeading
          eyebrow="FOUNDATIONAL PRINCIPLES"
          eyebrowVariant="cyan"
          title={
            <>
              Security Built on <span className="text-gradient-cyan">Practical Understanding</span>
            </>
          }
          description="Clear protection designed around how organizations genuinely operate—delivering actionable security without overwhelming technical jargon."
        />

        <div className={styles.principlesGrid}>
          {siteConfig.coreMessaging.valuePillars.map((pillar, index) => {
            const isMagenta = index === 1;
            return (
              <Card
                key={pillar.id}
                variant="gradient"
                glow={isMagenta ? "magenta" : "cyan"}
                interactive
                cyberCorners
                className={styles.principleCard}
              >
                <div
                  className={`${styles.iconWrapper} ${
                    isMagenta ? styles.iconWrapperMagenta : ""
                  }`}
                  aria-hidden="true"
                >
                  {icons[index]}
                </div>
                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                <span
                  className={`${styles.cardQuote} ${
                    isMagenta ? styles.cardQuoteMagenta : ""
                  }`}
                >
                  “{pillar.quote}”
                </span>
                <p className={styles.cardDescription}>{pillar.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
