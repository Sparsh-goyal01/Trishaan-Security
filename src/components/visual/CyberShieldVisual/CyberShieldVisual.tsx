import React from "react";
import styles from "./CyberShieldVisual.module.css";
import { Badge } from "../../ui/Badge/Badge";
import { siteConfig } from "../../../config/siteContent";

export const CyberShieldVisual: React.FC = () => {
  const tags = siteConfig.labels.floatingTags;

  return (
    <div className={styles.visualWrapper} aria-hidden="true">
      {/* Ambient background glow */}
      <div className={styles.ambientBackglow} />

      {/* Futuristic Vector Shield & Wireframe Core */}
      <svg
        viewBox="0 0 500 500"
        className={styles.svgScene}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="shieldBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" />
            <stop offset="45%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>

          <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#D946EF" stopOpacity="0.1" />
          </linearGradient>

          <radialGradient id="coreCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#05070B" stopOpacity="0" />
          </radialGradient>

          <filter id="vectorGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Orbital Tech Rings */}
        <g className={styles.rotateClockwise}>
          <circle
            cx="250"
            cy="250"
            r="215"
            stroke="rgba(0, 240, 255, 0.18)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
          />
          <circle
            cx="250"
            cy="250"
            r="230"
            stroke="rgba(148, 163, 184, 0.1)"
            strokeWidth="1"
            strokeDasharray="2 18"
          />
        </g>

        <g className={styles.rotateCounter}>
          <circle
            cx="250"
            cy="250"
            r="195"
            stroke="rgba(217, 70, 239, 0.2)"
            strokeWidth="1.5"
            strokeDasharray="16 20"
          />
          <circle cx="250" cy="55" r="3" fill="#00F0FF" />
          <circle cx="250" cy="445" r="3" fill="#D946EF" />
          <circle cx="55" cy="250" r="3" fill="#00F0FF" />
          <circle cx="445" cy="250" r="3" fill="#D946EF" />
        </g>

        {/* Isometric / Wireframe Polygonal Background Lattice */}
        <path
          d="M250 80 L380 155 L380 305 L250 380 L120 305 L120 155 Z"
          stroke="url(#gridGrad)"
          strokeWidth="1.5"
          fill="none"
        />
        <line x1="250" y1="80" x2="250" y2="380" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="1" />
        <line x1="120" y1="155" x2="380" y2="305" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
        <line x1="120" y1="305" x2="380" y2="155" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />

        {/* Main Geometric Shield Silhouette */}
        <path
          d="M250 60
             C300 60 405 85 405 85
             V240
             C405 345 320 420 250 450
             C180 420 95 345 95 240
             V85
             C95 85 200 60 250 60 Z"
          fill="rgba(10, 14, 23, 0.75)"
          stroke="url(#shieldBorderGrad)"
          strokeWidth="3.5"
          filter="url(#vectorGlow)"
        />

        {/* Inner Shield Facet Overlay */}
        <path
          d="M250 95
             L370 120
             V235
             C370 315 305 375 250 405
             C195 375 130 315 130 235
             V120
             L250 95 Z"
          fill="rgba(16, 22, 35, 0.4)"
          stroke="rgba(0, 240, 255, 0.3)"
          strokeWidth="1.5"
        />

        {/* Cyber Core Node (Pulsing Diamond & Center Light) */}
        <g className={styles.corePulse}>
          <circle cx="250" cy="245" r="50" fill="url(#coreCenterGlow)" />
          {/* Central Security Diamond */}
          <path
            d="M250 190 L295 245 L250 300 L205 245 Z"
            stroke="#00F0FF"
            strokeWidth="2.5"
            fill="rgba(0, 240, 255, 0.15)"
          />
          <path
            d="M250 210 L275 245 L250 280 L225 245 Z"
            stroke="#D946EF"
            strokeWidth="2"
            fill="rgba(217, 70, 239, 0.25)"
          />
          <circle cx="250" cy="245" r="5" fill="#FFFFFF" />
        </g>
      </svg>

      {/* Floating Concept Badges */}
      {tags[0] && (
        <div className={`${styles.floatingTag} ${styles.tagTopLeft}`}>
          <Badge variant="cyan" hasDot>
            {tags[0]}
          </Badge>
        </div>
      )}

      {tags[1] && (
        <div className={`${styles.floatingTag} ${styles.tagRight}`}>
          <Badge variant="magenta" hasDot>
            {tags[1]}
          </Badge>
        </div>
      )}

      {tags[2] && (
        <div className={`${styles.floatingTag} ${styles.tagBottomLeft}`}>
          <Badge variant="cyan" hasDot>
            {tags[2]}
          </Badge>
        </div>
      )}
    </div>
  );
};
