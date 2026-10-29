import React from "react";
import styles from "./Services.module.css";
import { siteConfig, type ServiceItem } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { SectionHeading } from "../../ui/SectionHeading/SectionHeading";
import { Card } from "../../ui/Card/Card";
import { Badge } from "../../ui/Badge/Badge";
import { Button } from "../../ui/Button/Button";
import { ShieldAlert, Users, Compass, Lock, ArrowRight } from "lucide-react";

export interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getServiceIcon = (iconName: ServiceItem["iconName"]) => {
    const size = 26;
    switch (iconName) {
      case "assessments":
        return <ShieldAlert size={size} />;
      case "awareness":
        return <Users size={size} />;
      case "consulting":
        return <Compass size={size} />;
      case "protection":
        return <Lock size={size} />;
      default:
        return <ShieldAlert size={size} />;
    }
  };

  const handleInquire = (serviceTitle: string) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className={styles.servicesSection} aria-label="Cybersecurity Services">
      <Container>
        <SectionHeading
          eyebrow="CORE SERVICES"
          eyebrowVariant="magenta"
          title={
            <>
              Practical Cybersecurity <span className="text-gradient-cyan">Capabilities</span>
            </>
          }
          description="Straightforward, targeted security services engineered to help organizations identify risks, educate teams, and strengthen digital defenses."
        />

        <div className={styles.servicesGrid}>
          {siteConfig.services.map((service, index) => {
            const isMagenta = index % 2 === 1;
            return (
              <Card
                key={service.id}
                variant="glass"
                glow={isMagenta ? "magenta" : "cyan"}
                interactive
                cyberCorners
                className={styles.serviceCard}
              >
                <div className={styles.cardTop}>
                  <div className={styles.cardHeader}>
                    <div
                      className={`${styles.iconBox} ${isMagenta ? styles.iconBoxMagenta : ""}`}
                      aria-hidden="true"
                    >
                      {getServiceIcon(service.iconName)}
                    </div>
                    <Badge variant={isMagenta ? "magenta" : "cyan"} hasDot={false}>
                      {service.badge}
                    </Badge>
                  </div>

                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceSummary}>{service.summary}</p>
                </div>

                <div className={styles.cardBottom}>
                  <Button
                    variant="outline"
                    size="sm"
                    iconRight={<ArrowRight size={14} />}
                    onClick={() => handleInquire(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                  >
                    Inquire About Service
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
