"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { isTvDisplayPath } from "../lib/mobileBottomBarPath";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const DESKTOP_SRC = "/images/sixredleaf-delivery-desktop.webp";
const MOBILE_SRC = "/images/sixredleaf-delivery-mobile.webp";
const ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";
const ARIA_LABEL = "SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)";

function nextContentSibling(banner: HTMLElement) {
  let el = banner.nextElementSibling as HTMLElement | null;
  while (el) {
    if (el.tagName !== "SCRIPT" && el.tagName !== "STYLE") return el;
    el = el.nextElementSibling as HTMLElement | null;
  }
  return null;
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const bannerRef = useRef<HTMLElement | null>(null);
  const srl = useSixRedLeafBannerConfig();

  useLayoutEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    const next = nextContentSibling(banner);
    if (!next) return;
    const paddingTop = Number.parseFloat(window.getComputedStyle(next).paddingTop) || 0;
    if (paddingTop < 96) return;
    next.dataset.sixRedLeafPad = String(paddingTop);
    next.style.paddingTop = "20px";
    return () => {
      if (next.dataset.sixRedLeafPad) {
        next.style.paddingTop = "";
        delete next.dataset.sixRedLeafPad;
      }
    };
  }, [pathname, srl.visible]);

  if (isTvDisplayPath(pathname) || !srl.visible) return null;

  return (
    <aside
      ref={bannerRef}
      className={styles.banner}
      data-sixredleaf-top-banner=""
      aria-label="Sponsored delivery banner"
    >
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={ARIA_LABEL}
      >
        <span className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.image} ${styles.desktop}`}
            src={srl.desktopImage ?? DESKTOP_SRC}
            alt={ALT}
            width={1440}
            height={480}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.image} ${styles.mobile}`}
            src={srl.mobileImage ?? MOBILE_SRC}
            alt={ALT}
            width={800}
            height={800}
          />
        </span>
      </a>
    </aside>
  );
}
