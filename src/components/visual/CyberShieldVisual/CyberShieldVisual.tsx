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
            <stop offset="0%" stopColor="#93B0FF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.75" />
          </linearGradient>

          <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6E8CFF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
          </linearGradient>

          <radialGradient id="coreCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#1800AD" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#040510" stopOpacity="0" />
          </radialGradient>

          <filter id="vectorGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.3 0"
              result="softBlur"
            />
            <feMerge>
              <feMergeNode in="softBlur" />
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
            stroke="rgba(110, 140, 255, 0.24)"
            strokeWidth="1.5"
            strokeDasharray="8 12"
          />
          <circle
            cx="250"
            cy="250"
            r="230"
            stroke="rgba(165, 176, 214, 0.12)"
            strokeWidth="1"
            strokeDasharray="2 18"
          />
        </g>

        <g className={styles.rotateCounter}>
          <circle
            cx="250"
            cy="250"
            r="195"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1.5"
            strokeDasharray="16 20"
          />
          <circle cx="250" cy="55" r="3" fill="#93B0FF" />
          <circle cx="250" cy="445" r="3" fill="#38BDF8" />
          <circle cx="55" cy="250" r="3" fill="#93B0FF" />
          <circle cx="445" cy="250" r="3" fill="#38BDF8" />
        </g>

        {/* Isometric / Wireframe Polygonal Background Lattice */}
        <path
          d="M250 80 L380 155 L380 305 L250 380 L120 305 L120 155 Z"
          stroke="url(#gridGrad)"
          strokeWidth="1.5"
          fill="none"
        />
        <line x1="250" y1="80" x2="250" y2="380" stroke="rgba(110, 140, 255, 0.18)" strokeWidth="1" />
        <line x1="120" y1="155" x2="380" y2="305" stroke="rgba(79, 107, 255, 0.18)" strokeWidth="1" />
        <line x1="120" y1="305" x2="380" y2="155" stroke="rgba(79, 107, 255, 0.18)" strokeWidth="1" />

        {/* Main Geometric Shield Silhouette */}
        <path
          d="M250 60
             C300 60 405 85 405 85
             V240
             C405 345 320 420 250 450
             C180 420 95 345 95 240
             V85
             C95 85 200 60 250 60 Z"
          fill="rgba(10, 15, 38, 0.78)"
          stroke="url(#shieldBorderGrad)"
          strokeWidth="2.5"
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
          fill="rgba(15, 23, 42, 0.45)"
          stroke="rgba(148, 163, 184, 0.22)"
          strokeWidth="1.25"
        />

        {/* Biometric Fingerprint Core (Echoing the Trishaan Security Emblem) */}
        <g className={styles.corePulse}>
          <circle cx="250" cy="245" r="78" fill="url(#coreCenterGlow)" />
          <circle cx="242" cy="264" r="10" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <circle cx="242" cy="264" r="21" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <circle
            cx="244"
            cy="262"
            r="32"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeDasharray="152 46"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M214 236 C222 214, 245 204, 268 212 C288 220, 298 242, 292 266"
            stroke="#E0E7FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M220 212 C236 196, 264 195, 282 210 C297 222, 305 239, 303 259"
            stroke="#93B0FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M232 194 C249 186, 272 189, 286 202"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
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
