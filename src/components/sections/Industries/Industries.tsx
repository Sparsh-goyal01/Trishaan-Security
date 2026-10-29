import React from "react";
import styles from "./Industries.module.css";
import { siteConfig, type IndustryItem } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Card } from "../../ui/Card/Card";
import {
  Briefcase,
  Factory,
  Layers,
  GraduationCap,
  HeartPulse,
  Scale,
} from "lucide-react";

export const Industries: React.FC = () => {
  const getIndustryIcon = (iconName: IndustryItem["iconName"]) => {
    const size = 20;
    switch (iconName) {
      case "sme":
        return <Briefcase size={size} />;
      case "manufacturing":
        return <Factory size={size} />;
      case "industrial":
        return <Layers size={size} />;
      case "education":
        return <GraduationCap size={size} />;
      case "healthcare":
        return <HeartPulse size={size} />;
      case "professional":
        return <Scale size={size} />;
      default:
        return <Briefcase size={size} />;
    }
  };

  return (
    <section id="industries" className={styles.industriesSection} aria-label="Target Industries">
      <Container>
        <SectionHeading
          eyebrow="TARGET SECTORS"
          eyebrowVariant="cyan"
          title={
            <>
              Protection Tailored to <span className="text-gradient-cyan">Your Environment</span>
            </>
          }
          description="Security planning should reflect each organization’s operational footprint, workflow realities, and actual risk exposure."
        />

        <div className={styles.industriesGrid}>
          {siteConfig.audiences.map((industry) => (
            <Card
              key={industry.id}
              variant="glass"
              glow="none"
              interactive
              cyberCorners={false}
              className={styles.industryCard}
            >
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper} aria-hidden="true">
                  {getIndustryIcon(industry.iconName)}
                </div>
                <h3 className={styles.industryTitle}>{industry.title}</h3>
              </div>
              <p className={styles.industryDescription}>{industry.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
