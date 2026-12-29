export const SRL_STORE_IDS: string[] = ["FYC", "FYC01", "fort-york-cannabis"];

export const SRL_DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: SRL_DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function resolveSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return HIDDEN_SRL_BANNER_CONFIG;

  const row = rows[0];
  if (!isRecord(row) || row.enabled !== true) return HIDDEN_SRL_BANNER_CONFIG;

  if (row.disabled_stores != null && !Array.isArray(row.disabled_stores)) {
    return HIDDEN_SRL_BANNER_CONFIG;
  }

  const disabled = Array.isArray(row.disabled_stores)
    ? row.disabled_stores.map((s) => String(s).trim().toLowerCase())
    : [];
  const mine = new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
  if (disabled.some((s) => mine.has(s))) return HIDDEN_SRL_BANNER_CONFIG;

  return {
    visible: true,
    href: nonEmpty(row.href) ?? SRL_DEFAULT_HREF,
    desktopImage: nonEmpty(row.desktop_image),
    mobileImage: nonEmpty(row.mobile_image),
  };
}
