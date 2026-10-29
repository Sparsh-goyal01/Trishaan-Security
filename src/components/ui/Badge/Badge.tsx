import React from "react";
import styles from "./Badge.module.css";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "cyan" | "magenta" | "neutral";
  hasDot?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "cyan",
  hasDot = true,
  children,
  className = "",
  ...props
}) => {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`.trim()} {...props}>
      {hasDot && (
        <span
          className={`${styles.dot} ${
            variant === "magenta" ? styles.dotMagenta : styles.dotCyan
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
