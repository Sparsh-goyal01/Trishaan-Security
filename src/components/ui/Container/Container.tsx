import React from "react";
import styles from "./Container.module.css";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "narrow" | "full";
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  variant = "default",
  as: Component = "div",
  children,
  className = "",
  ...props
}) => {
  return (
    <Component
      className={`${styles.container} ${styles[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
};
