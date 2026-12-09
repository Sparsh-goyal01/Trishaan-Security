import React from "react";
import styles from "./Hero.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { Button } from "../../ui/Button/Button";
import { Badge } from "../../ui/Badge/Badge";
import { CyberShieldVisual } from "../../visual/CyberShieldVisual/CyberShieldVisual";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className={styles.heroSection} aria-label="Hero Introduction">
      {/* Architectural Background Watermark */}
      <div className={styles.watermarkLayer} aria-hidden="true">
        <div
          className={styles.watermarkLockup}
          style={{
            WebkitTextStroke: "1.25px rgba(96, 165, 250, 0.22)",
            paintOrder: "stroke fill",
          }}
        >
          <span className={styles.watermarkDevanagari}>त्रि</span>
          <span className={styles.watermarkLatin}>SHAAN</span>
        </div>
      </div>

      <div className={styles.heroForeground}>
        <Container>
          <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrowRow}>
              <Badge variant="cyan" hasDot>
                {siteConfig.coreMessaging.heroEyebrow}
              </Badge>
            </div>

            <h1 className={styles.headline}>
              {siteConfig.coreMessaging.heroHeadline}
              <span className="text-gradient-cyan">
                {siteConfig.coreMessaging.heroHeadlineGradient}
              </span>
            </h1>

            <p className={styles.subheading}>{siteConfig.coreMessaging.heroSubheading}</p>

            <div className={styles.actions}>
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                iconRight={<ArrowRight size={18} />}
              >
                {siteConfig.coreMessaging.heroPrimaryCta}
              </Button>
              <Button
                href="#services"
                variant="secondary"
                size="lg"
                iconLeft={<ShieldCheck size={18} color="var(--color-accent-magenta-light)" />}
              >
                {siteConfig.coreMessaging.heroSecondaryCta}
              </Button>
            </div>

            {/* Core Brand Messaging Quotes */}
            <div className={styles.quotesRow}>
              {siteConfig.coreMessaging.quotes.map((quote, idx) => (
                <div key={idx} className={styles.quoteItem}>
                  <span className={styles.quoteDot} aria-hidden="true" />
                  <span>“{quote}”</span>
                </div>
              ))}
            </div>
          </div>

          {/* Central Cyber Shield Visual */}
          <div aria-label="Trishaan Security Core Visual" className={styles.heroShieldWrap}>
            <CyberShieldVisual />
          </div>
        </div>
        </Container>
      </div>
    </section>
  );
};
