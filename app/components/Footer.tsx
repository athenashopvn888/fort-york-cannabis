"use client";

import { useCigaretteState } from "./CigaretteStateProvider";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const showCigarettes = useCigaretteState().web;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <div className={styles.brand}>FORT YORK CANNABIS</div>
            <p className={styles.desc}>
              Cannabis store at 38 Fort York Blvd in Toronto. Phone is 437-783-2511. Open 24 hours.
            </p>
            <div className={styles.buttons}>
              <a href="https://maps.app.goo.gl/XRcfsdmCFQrE3UkT9" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                Open Map
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Store Details</h3>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Address:</span>
              <span>38 Fort York Blvd</span>
              <span>Toronto, ON M5V 3Z3</span>
              <span>Canada</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Phone:</span>
              <span>437-783-2511</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Hours:</span>
              <span className={styles.highlight}>Open 24 hours</span>
            </div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav className={styles.links}>
              <Link href="/">Home</Link>
              <Link href="/visit">Visit</Link>
              <Link href="/hours">Hours</Link>
              <Link href="/exotic">Exotic Weed</Link>
              <Link href="/premium">Premium Weed</Link>
              <Link href="/aaa">AAA+ Weed</Link>
              <Link href="/aa">AA Weed</Link>
              <Link href="/budget">Budget Weed</Link>
              <Link href="/weed-dispensary-toronto/">Toronto Store Page</Link>
              <Link href="/#menu">Menu</Link>
              <Link href="/info/fort-york-cannabis-local-visit-guide-2026">Local Visit Guide</Link>
              <Link href="/info/fort-york-cannabis-store">Fort York Cannabis Store</Link>
              <Link href="/info/cityplace-cannabis-dispensary">CityPlace Cannabis Dispensary</Link>
              <Link href="/info/downtown-toronto-weed-dispensary">Downtown Toronto Weed Store</Link>
              {showCigarettes ? (<Link href="/info/native-cigarettes-fort-york">Native Cigarettes Fort York</Link>) : null}
              {showCigarettes ? (<Link href="/native-cigarettes-fort-york">Native Cigarettes on Fort York Blvd</Link>) : null}
              <Link href="/info/nicotine-vapes-fort-york">Nicotine Vapes Fort York</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/delivery">Same-Day Delivery</Link>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            (c) {new Date().getFullYear()} FORT YORK CANNABIS. Adults 19+ only. Please consume responsibly. Store details are updated as they are ready.
          </p>
        </div>
      </div>
    </footer>
  );
}
