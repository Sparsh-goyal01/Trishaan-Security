import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./ReviewsSlideBar.module.css";
import { siteConfig, type ReviewItem } from "../../config/siteContent";
import { Badge } from "../ui/Badge/Badge";
import { Button } from "../ui/Button/Button";
import {
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageSquareQuote,
} from "lucide-react";

export interface ReviewsSlideBarProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

type RatingFilter = "all" | 5 | 4 | 3;

export const ReviewsSlideBar: React.FC<ReviewsSlideBarProps> = ({
  isOpen,
  onOpen,
  onClose,
}) => {
  const { reviews } = siteConfig;
  const [filter, setFilter] = useState<RatingFilter>("all");
  const dragStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const stats = useMemo(() => {
    const items = reviews.items;
    const total = items.length;
    const sum = items.reduce((acc, r) => acc + r.rating, 0);
    const average = total > 0 ? (sum / total).toFixed(1) : "0.0";
    const counts = {
      5: items.filter((r) => r.rating === 5).length,
      4: items.filter((r) => r.rating === 4).length,
      3: items.filter((r) => r.rating === 3).length,
    };
    return { total, average, counts };
  }, [reviews.items]);

  const filteredReviews: ReviewItem[] = useMemo(() => {
    if (filter === "all") return reviews.items;
    return reviews.items.filter((item) => item.rating === filter);
  }, [filter, reviews.items]);

  // Body scroll lock & Escape handler while the slide page is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Focus close button for keyboard accessibility
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 150);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Pointer swipe support on the right-edge handle (drag left to open)
  const handleHandlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartX.current = e.clientX;
  };

  const handleHandlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (deltaX < -24 || Math.abs(deltaX) < 10) {
      onOpen();
    }
  };

  // Pointer swipe support on the open drawer (drag right to close)
  const handleDrawerTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    dragStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleDrawerTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? dragStartX.current;
    const deltaX = endX - dragStartX.current;
    dragStartX.current = null;
    if (deltaX > 65) {
      onClose();
    }
  };

  const handleContactCta = () => {
    onClose();
    window.setTimeout(() => {
      const contactEl = document.getElementById("contact");
      contactEl?.scrollIntoView({ behavior: "smooth" });
    }, 260);
  };

  return (
    <>
      {/* Interactive Right-Edge Slide Toggle Handle */}
      <button
        type="button"
        className={`${styles.edgeToggle} ${isOpen ? styles.edgeToggleHidden : ""}`}
        onClick={onOpen}
        onPointerDown={handleHandlePointerDown}
        onPointerUp={handleHandlePointerUp}
        aria-label={`Open client reviews drawer (${stats.average} stars across ${stats.total} sample reviews)`}
        aria-expanded={isOpen}
        aria-controls="reviews-slide-page"
      >
        <span className={styles.edgeGlowBar} aria-hidden="true" />
        <span className={styles.edgeScorePill}>
          <Star size={11} className={styles.edgeStarIcon} fill="currentColor" />
          <span>{stats.average}</span>
        </span>

        <span className={styles.edgeLabelWrap}>
          <ChevronLeft size={14} className={styles.edgeChevron} aria-hidden="true" />
          <span className={styles.edgeVerticalText}>REVIEWS</span>
        </span>

        <span className={styles.edgeCountBadge}>{stats.total}</span>
      </button>

      {/* Dimmed Backdrop Overlay */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Right-Side Sliding Reviews Page */}
      <aside
        id="reviews-slide-page"
        className={`${styles.drawerPanel} ${isOpen ? styles.drawerPanelOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Client Reviews"
        aria-hidden={!isOpen}
        onTouchStart={handleDrawerTouchStart}
        onTouchEnd={handleDrawerTouchEnd}
      >
        {/* Docked Left-Edge Slide-Back Tab (visible when open on larger screens) */}
        <button
          type="button"
          className={styles.slideBackHandle}
          onClick={onClose}
          aria-label="Slide reviews closed"
          tabIndex={isOpen ? 0 : -1}
        >
          <ChevronRight size={15} />
          <span className={styles.slideBackText}>HIDE</span>
        </button>

        {/* Ambient Header Glow */}
        <div className={styles.panelAmbientGlow} aria-hidden="true" />

        {/* Drawer Header */}
        <div className={styles.drawerHeader}>
          <div className={styles.headerTopRow}>
            <Badge variant="cyan" hasDot>
              {reviews.eyebrow}
            </Badge>
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close reviews panel"
              tabIndex={isOpen ? 0 : -1}
            >
              <X size={18} />
            </button>
          </div>

          <h2 className={styles.drawerTitle}>{reviews.title}</h2>
          <p className={styles.drawerSubtitle}>{reviews.subtitle}</p>
        </div>

        {/* Scrollable Content Area */}
        <div className={styles.scrollBody}>
          {/* Summary Rating Card */}
          <div className={styles.summaryCard}>
            <div className={styles.summaryLeft}>
              <div className={styles.avgRow}>
                <span className={styles.avgScore}>{stats.average}</span>
                <span className={styles.avgOutOf}>/ 5.0</span>
              </div>
              <div className={styles.starsRow} aria-label={`${stats.average} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <Star
                    key={starIdx}
                    size={15}
                    className={
                      starIdx <= Math.round(Number(stats.average))
                        ? styles.starFilled
                        : styles.starDim
                    }
                    fill={starIdx <= Math.round(Number(stats.average)) ? "currentColor" : "none"}
                  />
                ))}
              </div>
            </div>

            <div className={styles.distributionBars}>
              {([5, 4, 3] as const).map((tier) => {
                const count = stats.counts[tier];
                const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={tier} className={styles.barRow}>
                    <span className={styles.barTier}>{tier}★</span>
                    <div className={styles.barTrack}>
                      <div className={styles.barFill} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={styles.barCount}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rating Filter Pills */}
          <div className={styles.filterRow} role="tablist" aria-label="Filter reviews by rating">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`${styles.filterPill} ${filter === "all" ? styles.filterPillActive : ""}`}
              onClick={() => setFilter("all")}
              tabIndex={isOpen ? 0 : -1}
            >
              All ({stats.total})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 5}
              className={`${styles.filterPill} ${filter === 5 ? styles.filterPillActive : ""}`}
              onClick={() => setFilter(5)}
              tabIndex={isOpen ? 0 : -1}
            >
              5★ ({stats.counts[5]})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 4}
              className={`${styles.filterPill} ${filter === 4 ? styles.filterPillActive : ""}`}
              onClick={() => setFilter(4)}
              tabIndex={isOpen ? 0 : -1}
            >
              4★ ({stats.counts[4]})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 3}
              className={`${styles.filterPill} ${filter === 3 ? styles.filterPillActive : ""}`}
              onClick={() => setFilter(3)}
              tabIndex={isOpen ? 0 : -1}
            >
              3★ ({stats.counts[3]})
            </button>
          </div>

          {/* Review Cards */}
          <div className={styles.reviewsList}>
            {filteredReviews.map((item) => (
              <article key={item.id} className={styles.reviewCard}>
                <div className={styles.reviewCardTop}>
                  <div className={styles.reviewerIdentity}>
                    <div className={styles.avatarBadge} aria-hidden="true">
                      {item.initials}
                    </div>
                    <div className={styles.reviewerMeta}>
                      <h3 className={styles.reviewerName}>{item.reviewerName}</h3>
                      <p className={styles.reviewerOrg}>
                        {item.role} · {item.organization}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`${styles.ratingChip} ${
                      item.rating === 3 ? styles.ratingChipMixed : ""
                    }`}
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    <Star size={12} fill="currentColor" />
                    <span>{item.rating}.0</span>
                  </div>
                </div>

                <div className={styles.reviewQuoteWrap}>
                  <MessageSquareQuote size={14} className={styles.quoteMarkIcon} aria-hidden="true" />
                  <p className={styles.reviewComment}>“{item.comment}”</p>
                </div>

                <div className={styles.reviewCardFooter}>
                  <span className={styles.serviceTag}>{item.service}</span>
                  <span className={styles.dateLabel}>{item.dateLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sticky Footer Action */}
        <div className={styles.drawerFooter}>
          <span className={styles.footerCaption}>
            Want practical security clarity for your team?
          </span>
          <Button
            type="button"
            variant="primary"
            size="md"
            iconRight={<ArrowRight size={15} />}
            onClick={handleContactCta}
          >
            Discuss Your Security
          </Button>
        </div>
      </aside>
    </>
  );
};
