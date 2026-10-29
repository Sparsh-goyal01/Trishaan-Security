import React from "react";
import styles from "./Button.module.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  href,
  className = "",
  children,
  ...props
}) => {
  const combinedClass = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={combinedClass}>
        {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
        <span>{children}</span>
        {iconRight && <span className={`${styles.icon} ${styles.iconRight}`}>{iconRight}</span>}
      </a>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className={`${styles.icon} ${styles.iconRight}`}>{iconRight}</span>}
    </button>
  );
};
