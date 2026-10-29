import React from "react";
import styles from "./SectionHeading.module.css";
import { Badge } from "../Badge/Badge";

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowVariant?: "cyan" | "magenta" | "neutral";
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  eyebrowVariant = "cyan",
  title,
  description,
  align = "center",
  as: Component = "h2",
  className = "",
}) => {
  return (
    <div className={`${styles.wrapper} ${styles[align]} ${className}`.trim()}>
      {eyebrow && <Badge variant={eyebrowVariant}>{eyebrow}</Badge>}
      <Component className={styles.title}>{title}</Component>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};
