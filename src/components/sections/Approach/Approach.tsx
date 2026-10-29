import React from "react";
import styles from "./Approach.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Card } from "../../ui/Card/Card";

export const Approach: React.FC = () => {
  const { approach } = siteConfig;

  return (
    <section id="approach" className={styles.approachSection} aria-label="Our Approach">
      <Container>
        <SectionHeading
          eyebrow={approach.eyebrow}
          eyebrowVariant="cyan"
          title={
            <>
              How We Help You <span className="text-gradient-cyan">Build Resilience</span>
            </>
          }
          description={approach.description}
        />

        <div className={styles.stepsGrid}>
          {approach.steps.map((step, idx) => {
            const isMagenta = idx % 2 === 1;
            return (
              <Card
                key={step.stepNumber}
                variant="gradient"
                glow={isMagenta ? "magenta" : "cyan"}
                interactive
                cyberCorners
                className={styles.stepCard}
              >
                <div className={styles.stepHeader}>
                  <span
                    className={`${styles.stepNumber} ${
                      isMagenta ? styles.stepNumberMagenta : ""
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <span className={styles.stepTagline}>{step.tagline}</span>
                </div>

                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </Card>
            );
          })}
        </div>

        <p className={styles.disclaimerNotice}>
          * {approach.disclaimer}
        </p>
      </Container>
    </section>
  );
};
