import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("native cigarettes landing keeps its URL, title, h1 source, and canonical", () => {
  const page = read("app/native-cigarettes-fort-york/page.tsx");
  const authority = read("app/lib/authorityPages.ts");
  assert.match(page, /canonical: "\/native-cigarettes-fort-york"/);
  assert.match(page, /Native Cigarettes Fort York Blvd & CityPlace, Downtown Toronto \| Fort York Cannabis/);
  assert.match(authority, /title: "Native Cigarettes on Fort York Boulevard near CityPlace"/);
  assert.match(page, /getCigaretteSnapshot/);
  assert.match(page, /loadLiveMenuCatalog/);
});

test("native cigarettes landing adds live cards, packs and cartons copy, and five FAQs", () => {
  const authority = read("app/lib/authorityPages.ts");
  const additive = read("app/components/NativeCigarettesAdditive.tsx");
  const landing = read("app/components/AuthorityLanding.tsx");
  const cigarettesBlock = authority.match(/cigarettes: \{[\s\S]*?vape: \{/)?.[0] || "";
  const faqCount = [...cigarettesBlock.matchAll(/\{ q: "/g)].length;
  assert.equal(faqCount, 5);
  assert.match(cigarettesBlock, /packs and cartons only/);
  assert.match(cigarettesBlock, /38 Fort York Blvd, Toronto, ON M5V 3Z3/);
  assert.match(cigarettesBlock, /open 24 hours daily/);
  assert.match(cigarettesBlock, /Walk in at 38 Fort York Blvd/);
  assert.match(additive, /loadLiveMenuCatalog|cigaretteProductsFromLiveMenu/);
  assert.match(additive, /CIGARETTE/);
  assert.match(additive, /\/items\/cigarettes/);
  assert.match(additive, /telHref/);
  assert.match(additive, /Packs and cartons only/);
  assert.match(landing, /BreadcrumbList/);
  assert.match(landing, /FAQPage/);
  assert.match(landing, /Native Cigarettes Fort York/);
  assert.doesNotMatch(additive, /loose|single cigarette/i);
  assert.doesNotMatch(cigarettesBlock, /loose|single cigarette/i);
});

test("sitemap, homepage, and footer keep additive native cigarette links", () => {
  const sitemap = read("app/sitemap.ts");
  const home = read("app/page.tsx");
  const footer = read("app/components/Footer.tsx");
  assert.match(sitemap, /\/native-cigarettes-fort-york`, lastModified: now, changeFrequency: "weekly", priority: 0\.9/);
  assert.match(home, /\["Native cigarettes near CityPlace", "\/native-cigarettes-fort-york"\]/);
  assert.match(footer, /href="\/info\/native-cigarettes-fort-york"/);
  assert.match(footer, /href="\/native-cigarettes-fort-york"/);
});

test("protected cigarette routes stay in place", () => {
  assert.match(read("app/info/[seoPage]/page.tsx"), /native-cigarettes-fort-york|seoPage/);
  assert.match(read("app/lib/seoPages.ts"), /slug: "native-cigarettes-fort-york"/);
  assert.match(read("app/lib/products.ts"), /slug: "cigarettes"/);
  assert.match(read("next.config.ts"), /source: "\/cigarettes"/);
  assert.match(read("app/resources/resourceData.ts"), /native-smokes/);
  assert.match(read("app/components/useSixRedLeafBannerConfig.ts"), /srl_top_banner/);
});
