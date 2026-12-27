"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useCigaretteState } from "./CigaretteStateProvider";
import { filterCigaretteEntries, isCigaretteEntry } from "../lib/siteConfig";
import SixRedLeafTopBanner from "./SixRedLeafTopBanner";

const ALL_LINKS: { href: string; label: string; featured?: boolean }[] = [
  { href: "/", label: "Home" },
  { href: "/visit", label: "Visit" },
  { href: "/hours", label: "Hours" },
  { href: "/menu", label: "Menu" },
  { href: "/exotic", label: "Exotic" },
  { href: "/premium", label: "Premium" },
  { href: "/aaa", label: "AAA+" },
  { href: "/aa", label: "AA" },
  { href: "/budget", label: "Budget" },
  { href: "/info/native-cigarettes-fort-york", label: "Native Cigs" },
  { href: "/info/nicotine-vapes-fort-york", label: "Vapes" },
  { href: "/contact", label: "Contact" },
  { href: "/careers/budtender", label: "Join Team", featured: true },
  { href: "/faq", label: "FAQ" },
  { href: "/resources", label: "Resources" },
  { href: "/guides", label: "Guides" },
];

export default function Navbar() {
  const pathname = usePathname();
  const showCigarettes = useCigaretteState().web;

  return (
    <>
    <nav className={styles.navbar} id="main-nav">
      <div className={styles.topBar}>
        <Link href="/" className={styles.logo} style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <img src="/brand/fort-york-icon.png" alt="FORT YORK CANNABIS logo" style={{ width: "34px", height: "34px", borderRadius: "8px" }} />
          <span style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: "17px",
            letterSpacing: "0.04em",
            color: "white",
          }}>
            FORT YORK CANNABIS
          </span>
        </Link>
        <div className={styles.topBarRight}>
          <span className={styles.open}>OPEN 24 HOURS</span>
        </div>
      </div>

      <div className={styles.scrollBar}>
        <div className={styles.scrollInner}>
          {filterCigaretteEntries(ALL_LINKS).filter((link) => showCigarettes || !isCigaretteEntry(link)).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.pill} ${link.featured ? styles.pillHiring : ""} ${isActive ? styles.pillActive : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
    <SixRedLeafTopBanner />
    </>
  );
}
