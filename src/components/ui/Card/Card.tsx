import React from "react";
import styles from "./Card.module.css";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "gradient";
  glow?: "none" | "cyan" | "magenta";
  interactive?: boolean;
  cyberCorners?: boolean;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const Card: React.FC<CardProps> = ({
  variant = "glass",
  glow = "none",
  interactive = false,
  cyberCorners = true,
  children,
  className = "",
  as: Component = "div",
  ...props
}) => {
  const glowClass = glow === "cyan" ? styles.glowCyan : glow === "magenta" ? styles.glowMagenta : "";
  const interactiveClass = interactive ? styles.interactive : "";

  return (
    <Component
      className={`${styles.card} ${styles[variant]} ${glowClass} ${interactiveClass} ${className}`.trim()}
      {...props}
    >
      {cyberCorners && (
        <>
          <div className={styles.cornerTopLeft} aria-hidden="true" />
          <div className={styles.cornerBottomRight} aria-hidden="true" />
        </>
      )}
      {children}
    </Component>
  );
};
