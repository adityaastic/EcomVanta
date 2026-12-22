'use client';

import { useEffect, useRef, useState } from 'react';

interface FooterSnowmanProps {
  /** "footer" = bottom-left inside footer; "section-right" = larger Snowman perched on right side of snowdrift */
  variant?: 'footer' | 'section-right';
}

/**
 * Photorealistic 3D Festive Snowman component (/festive/snowman.webp).
 * - Renders cleanly on both pure white and dark navy backgrounds with zero edge halo
 * - GPU-composited gentle idle sway pivoting from the snow base
 * - Automatically pauses animation when off-screen via IntersectionObserver
 * - Respects prefers-reduced-motion and never blocks clicks (pointer-events: none)
 */
export default function FooterSnowman({ variant = 'footer' }: FooterSnowmanProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`ev-footer-snowman${variant === 'section-right' ? ' ev-footer-snowman--section-right' : ''}${isVisible ? ' ev-footer-snowman--active' : ''}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/festive/snowman.webp"
        alt=""
        width={520}
        height={668}
        loading="lazy"
        decoding="async"
        className="ev-footer-snowman__img"
      />

      <style>{`
        .ev-footer-snowman {
          position: absolute;
          left: clamp(14px, 2vw, 34px);
          bottom: 62px;
          width: 186px;
          aspect-ratio: 520 / 668;
          z-index: 2;
          pointer-events: none;
          user-select: none;
          transform-origin: 50% 96%;
          animation: ev-snowman-sway 5.5s ease-in-out infinite alternate;
          animation-play-state: paused;
          will-change: transform;
        }

        .ev-footer-snowman--section-right {
          left: auto;
          right: clamp(8px, 1.2vw, 24px);
          bottom: 30px;
          width: clamp(180px, 13.5vw, 235px);
          z-index: 5;
        }

        .ev-footer-snowman--active {
          animation-play-state: running;
        }

        .ev-footer-snowman__img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: 50% 100%;
          filter: drop-shadow(0 8px 14px rgba(0, 14, 30, 0.28));
        }

        .ev-footer-snowman--section-right .ev-footer-snowman__img {
          filter: drop-shadow(0 7px 12px rgba(10, 35, 62, 0.2));
        }

        @keyframes ev-snowman-sway {
          0%   { transform: rotate(-1.5deg); }
          100% { transform: rotate(1.6deg); }
        }

        @media (max-width: 1679px) and (min-width: 1280px) {
          .ev-footer-snowman {
            width: clamp(122px, 9.6vw, 158px);
            left: 10px;
            bottom: 62px;
          }
          .ev-footer-snowman--section-right {
            width: clamp(128px, 10.2vw, 172px);
            left: auto;
            right: 6px;
            bottom: 30px;
          }
        }

        @media (max-width: 1279px) and (min-width: 1025px) {
          .ev-footer-snowman {
            width: 98px;
            left: 8px;
            bottom: 62px;
          }
          .ev-footer-snowman--section-right {
            width: 98px;
            left: auto;
            right: 6px;
            bottom: 28px;
          }
        }

        @media (max-width: 1024px) {
          .ev-footer-snowman {
            width: 104px;
            left: 14px;
            bottom: 14px;
          }
          .ev-footer-snowman--section-right {
            width: 102px;
            left: auto;
            right: 10px;
            bottom: 24px;
          }
        }

        @media (max-width: 640px) {
          .ev-footer-snowman {
            width: 80px;
            left: 10px;
            bottom: 12px;
            opacity: 0.96;
          }
          .ev-footer-snowman--section-right {
            width: 74px;
            left: auto;
            right: 6px;
            bottom: 18px;
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ev-footer-snowman {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
