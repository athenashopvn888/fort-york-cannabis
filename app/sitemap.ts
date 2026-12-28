import { SHOW_CIGARETTES, isCigarettePath } from "./lib/siteConfig";
const withoutCigaretteUrls = (entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
  SHOW_CIGARETTES ? entries : entries.filter((entry) => !isCigarettePath(new URL(entry.url).pathname));

import type { MetadataRoute } from "next";
import { DELIVERY_GUIDE_REGISTRY } from "./lib/deliveryGuideRegistry";
import { SEO_PAGES } from "./lib/seoPages";
import { MENU_CATEGORIES, allFlowers, allItems, type ItemProduct } from "./lib/products";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { TIER_ROUTE_SLUGS } from "./lib/tierRoutes";
import { GUIDE_REGISTRY } from "./lib/guideRegistry";
import { loadFleetArticles } from "./lib/fleet/articles";
import { codedSlugBlocksFleet } from "./lib/fleet/codedArticles";
import { loadLiveMenuCatalog } from "./lib/liveMenuCatalog";
import { CATEGORY_LANDINGS, isPublicCatalogItem } from "./lib/publicCatalog";

const BASE = "https://fortyorkcannabis.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/hours`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/weed-dispensary-toronto`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/delivery`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/menu`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/weed-dispensary-fort-york`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/24-hour-fort-york-dispensary`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/native-cigarettes-fort-york`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/nicotine-vape-fort-york`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/resources/clones-vs-seeds-cannabis`, lastModified: "2026-10-29", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/what-is-a-hemp-wick`, lastModified: "2026-11-06", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/weed-ash-colour`, lastModified: "2026-11-24", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/what-is-a-rolling-tray`, lastModified: "2026-12-01", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/what-is-a-torch-lighter`, lastModified: "2026-12-09", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/pre-roll-types-decoded-fort-york`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.65 },
    { url: `${BASE}/resources/cones-vs-joints`, lastModified: "2026-12-28", changeFrequency: "weekly", priority: 0.65 },
  ];

  const tierPages: MetadataRoute.Sitemap = TIER_ROUTE_SLUGS.map((slug) => ({
    url: `${BASE}/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.map((p) => ({
    url: `${BASE}/info/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const menuPages: MetadataRoute.Sitemap = MENU_CATEGORIES.map((category) => ({
    url: `${BASE}/items/${category.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.55,
  }));

  const resourcePages: MetadataRoute.Sitemap = RESOURCE_PAGES.map((page) => ({
    url: `${BASE}${page.path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: page.path === "/resources" ? 0.75 : 0.65,
  }));

  const guidePages: MetadataRoute.Sitemap = [...GUIDE_REGISTRY, ...DELIVERY_GUIDE_REGISTRY].map((guide) => ({
    url: `${BASE}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const categoryLandings: MetadataRoute.Sitemap = Object.values(CATEGORY_LANDINGS).map((landing) => ({
    url: `${BASE}${landing.path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  let flowerPages: MetadataRoute.Sitemap = [];
  let itemDetailPages: MetadataRoute.Sitemap = [];
  try {
    const live = await loadLiveMenuCatalog();
    const flowerBySlug = new Map<string, string>();
    for (const flower of allFlowers) flowerBySlug.set(flower.slug, flower.slug);
    for (const flower of live.flowers) flowerBySlug.set(flower.slug, flower.slug);
    flowerPages = [...flowerBySlug.keys()].map((slug) => ({
      url: `${BASE}/flower/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
    const itemBySlug = new Map<string, string>();
    for (const item of [...allItems, ...(live.items as ItemProduct[])].filter((item) => isPublicCatalogItem(item))) {
      itemBySlug.set(item.slug, item.slug);
    }
    itemDetailPages = [...itemBySlug.keys()].map((slug) => ({
      url: `${BASE}/item/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch {
    flowerPages = [];
    itemDetailPages = [];
  }

  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      fleetArticlePages = loaded.articles.filter((article) => !codedSlugBlocksFleet(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }

  return withoutCigaretteUrls([...staticPages, ...tierPages, ...seoPages, ...menuPages, ...categoryLandings, ...flowerPages, ...itemDetailPages, ...resourcePages, ...guidePages, ...fleetArticlePages]);
}
