import React, { useState, useEffect, useRef } from "react";
import styles from "./Header.module.css";
import { siteConfig } from "../../../config/siteContent";
import { Container } from "../../ui/Container/Container";
import { Button } from "../../ui/Button/Button";
import { Menu, X, ArrowRight } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  // Monitor scroll for glass background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle escape key and body scroll lock for mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`${styles.headerWrapper} ${isScrolled ? styles.scrolled : ""}`}>
      <Container>
        <div className={styles.inner}>
          {/* Trishaan Security Wordmark Treatment */}
          <a href="#main-content" className={styles.brand} aria-label="Trishaan Security Home">
            <div className={styles.brandLogo} aria-hidden="true">
              <img
                src="/trishaan-mark.png"
                alt=""
                className={styles.brandLogoImg}
              />
            </div>
            <div className={styles.brandText}>
              <span className={styles.brandName}>
                <span className={styles.brandNamePrimary}>TRISHAAN</span>
                <span className={styles.brandNameAccent}>SECURITY</span>
              </span>
              <span className={styles.brandSub}>SECURE WHAT MATTERS.</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            {siteConfig.navigation.items.map((item) => (
              <a key={item.id} href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className={styles.desktopActions}>
            <Button
              href={siteConfig.navigation.cta.href}
              variant="primary"
              size="sm"
              iconRight={<ArrowRight size={14} />}
            >
              {siteConfig.navigation.cta.label}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={toggleBtnRef}
            type="button"
            className={styles.mobileMenuToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile Backdrop Overlay */}
      <div
        className={`${styles.mobileOverlay} ${mobileMenuOpen ? styles.mobileOverlayOpen : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileDrawerOpen : ""}`}
        aria-label="Mobile Navigation"
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.mobileDrawerHeader}>
          <div className={styles.brand}>
            <div className={styles.brandLogo} aria-hidden="true">
              <img
                src="/trishaan-mark.png"
                alt=""
                className={styles.brandLogoImg}
              />
            </div>
            <div className={styles.brandText}>
              <span className={styles.brandName}>
                <span className={styles.brandNamePrimary}>TRISHAAN</span>
                <span className={styles.brandNameAccent}>SECURITY</span>
              </span>
              <span className={styles.brandSub}>NAVIGATION</span>
            </div>
          </div>
          <button
            type="button"
            className={styles.mobileMenuToggle}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className={styles.mobileNavLinks} aria-label="Mobile Navigation Links">
          {siteConfig.navigation.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={handleLinkClick}
            >
              <span className={styles.mobileNavLinkTitle}>{item.label}</span>
              {item.description && (
                <span className={styles.mobileNavLinkDesc}>{item.description}</span>
              )}
            </a>
          ))}
        </nav>

        <div className={styles.mobileDrawerFooter}>
          <Button
            href={siteConfig.navigation.cta.href}
            variant="primary"
            size="md"
            iconRight={<ArrowRight size={16} />}
            onClick={handleLinkClick}
          >
            {siteConfig.navigation.cta.label}
          </Button>
        </div>
      </div>
    </header>
  );
};
