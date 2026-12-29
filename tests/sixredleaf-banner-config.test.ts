import assert from "node:assert/strict";
import test from "node:test";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  SRL_DEFAULT_HREF,
  SRL_STORE_IDS,
} from "../app/lib/sixRedLeafBannerConfig.ts";

test("SRL banner stays hidden until config explicitly enables this store", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.deepEqual(SRL_STORE_IDS, ["FYC", "FYC01", "fort-york-cannabis"]);

  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig(undefined).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig({ enabled: true }).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{}]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "FYC" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["FYC01"] }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["fort-york-cannabis"] }]).visible, false);
});

test("SRL banner shows only after a successful explicit enable, keeping href and image overrides", () => {
  const shown = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: ["OTHER"],
      href: "https://sixredleaf.com/custom",
      desktop_image: "https://cdn.example/desktop.webp",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);

  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");

  const fallback = resolveSixRedLeafBannerConfig([{ enabled: true, href: "  ", desktop_image: "", mobile_image: null }]);
  assert.equal(fallback.visible, true);
  assert.equal(fallback.href, SRL_DEFAULT_HREF);
  assert.equal(fallback.desktopImage, null);
  assert.equal(fallback.mobileImage, null);
});
