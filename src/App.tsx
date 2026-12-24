import React, { useState } from "react";
import styles from "./App.module.css";
import { Header } from "./components/layout/Header/Header";
import { Footer } from "./components/layout/Footer/Footer";
import { Hero } from "./components/sections/Hero/Hero";
import { Principles } from "./components/sections/Principles/Principles";
import { Services } from "./components/sections/Services/Services";
import { Industries } from "./components/sections/Industries/Industries";
import { Approach } from "./components/sections/Approach/Approach";
import { ClosingCta } from "./components/sections/ClosingCta/ClosingCta";
import { Contact } from "./components/sections/Contact/Contact";
import { ReviewsSlideBar } from "./components/reviews/ReviewsSlideBar";

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>("");
  const [isReviewsOpen, setIsReviewsOpen] = useState<boolean>(false);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  return (
    <>
      <div
        className={`cyber-grid-bg ${styles.pageWrapper} ${
          isReviewsOpen ? styles.pageWrapperShifted : ""
        }`}
      >
      {/* Ambient Cyber Lighting Blobs */}
      <div className="ambient-glow-top" aria-hidden="true" />
      <div className="ambient-glow-side" aria-hidden="true" />

      {/* Global Accessible Navigation */}
      <Header />

      {/* Main Content Body */}
      <main id="main-content" className={styles.mainContent}>
        {/* 1. Hero Section */}
        <Hero />

        <div className={styles.sectionDivider} aria-hidden="true" />

        {/* 2. Principles / Trust Through Clarity */}
        <Principles />

        <div className={styles.sectionDivider} aria-hidden="true" />

        {/* 3. Core Services */}
        <Services onSelectService={handleSelectService} />

        <div className={styles.sectionDivider} aria-hidden="true" />

        {/* 4. Target Industries */}
        <Industries />

        <div className={styles.sectionDivider} aria-hidden="true" />

        {/* 5. 4-Step Approach */}
        <Approach />

        {/* 6. Closing CTA Banner */}
        <ClosingCta />

        <div className={styles.sectionDivider} aria-hidden="true" />

        {/* 7. Functional Contact Prototype */}
        <Contact key={selectedService || "default"} preselectedService={selectedService} />
      </main>

        {/* Global Semantic Footer */}
        <Footer />
      </div>

      {/* Right-Edge Client Reviews Slide Bar */}
      <ReviewsSlideBar
        isOpen={isReviewsOpen}
        onOpen={() => setIsReviewsOpen(true)}
        onClose={() => setIsReviewsOpen(false)}
      />
    </>
  );
};

export default App;
