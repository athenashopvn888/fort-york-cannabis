import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
const tvPath = readFileSync(new URL("../app/lib/mobileBottomBarPath.ts", import.meta.url), "utf8");

const banner = readFileSync(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8");
const bannerConfig = readFileSync(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8");
const bannerResolve = readFileSync(new URL("../app/lib/sixRedLeafBannerConfig.ts", import.meta.url), "utf8");
const navbar = readFileSync(new URL("../app/components/Navbar.tsx", import.meta.url), "utf8");
const delivery = readFileSync(new URL("../app/delivery/DeliveryCatalog.tsx", import.meta.url), "utf8");
const gbp = readFileSync(new URL("../app/components/GBPLandingPage.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const tvPage = readFileSync(new URL("../app/tv/page.tsx", import.meta.url), "utf8");
const tv2Page = readFileSync(new URL("../app/tv2/page.tsx", import.meta.url), "utf8");

test("SixRedLeaf banner assets are in public/images", () => {
  assert.equal(existsSync(new URL("../public/images/sixredleaf-delivery-desktop.webp", import.meta.url)), true);
  assert.equal(existsSync(new URL("../public/images/sixredleaf-delivery-mobile.webp", import.meta.url)), true);
});

test("SixRedLeafTopBanner is a client component excluded from TV boards", () => {
  assert.match(banner, /"use client"/);
  assert.match(banner, /usePathname/);
  assert.match(banner, /isTvDisplayPath/);
  assert.match(tvPath, /pathname === "\/tv"/);
  assert.match(tvPath, /pathname === "\/tv2"/);
  assert.match(tvPath, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(tvPath, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.doesNotMatch(tvPage, /SixRedLeafTopBanner/);
  assert.doesNotMatch(tv2Page, /SixRedLeafTopBanner/);
});

test("banner sits below the store navbar and keeps sponsored link attributes", () => {
  const navClose = navbar.indexOf("</nav>");
  const bannerUse = navbar.indexOf("<SixRedLeafTopBanner");
  assert.ok(navClose > 0 && bannerUse > navClose);
  assert.match(banner, /useSixRedLeafBannerConfig/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(bannerConfig, /HIDDEN_SRL_BANNER_CONFIG/);
  assert.match(bannerConfig, /resolveSixRedLeafBannerConfig/);
  assert.match(bannerResolve, /visible: false/);
  assert.match(bannerResolve, /row\.enabled !== true/);
  assert.match(bannerResolve, /https:\/\/sixredleaf.com\/delivery/);
  assert.match(banner, /!srl\.visible/);
  assert.match(banner, /target="_blank"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /SixRedLeaf Smoke Shop - Native Smoke Delivery \(Sponsored\)/);
  assert.match(banner, /aria-label=\{ARIA_LABEL\}/);
  assert.match(banner, /alt=\{ALT\}/);
  assert.match(banner, /Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)/);
  assert.match(banner, /width=\{1440\}/);
  assert.match(banner, /height=\{480\}/);
  assert.match(banner, /width=\{800\}/);
  assert.match(banner, /height=\{800\}/);
  assert.match(delivery, /<SixRedLeafTopBanner \/>/);
  assert.match(gbp, /<SixRedLeafTopBanner \/>/);
});

test("additive SEO: existing sitemap, titles, and root layout stay intact", () => {
  assert.match(sitemap, /weed-dispensary-toronto/);
  assert.match(sitemap, /\/visit/);
  assert.match(layout, /Fort York Cannabis Dispensary Weed Delivery/);
  assert.doesNotMatch(sitemap, /sixredleaf/i);
});
