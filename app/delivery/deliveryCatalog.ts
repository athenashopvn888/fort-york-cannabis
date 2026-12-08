import menu from "./delivery-menu.json" with { type: "json" };

export type DeliveryTier = "SHREDS" | "Budget" | "BC Premium" | "CRAFTS" | "Exotics";
export type DeliveryOption = { key: string; label: string; price: number };
export type DeliveryOffer = {
  kind: "prime_time" | "multi_ounce";
  title?: string;
  quantity?: number;
  price?: number;
  weight?: string;
  bonus?: string;
  perUnitPrice?: number;
  totalPrice?: number;
  label: string;
};
export type DeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: DeliveryTier;
  category: string;
  strain: string;
  thc: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: DeliveryOption[];
  offers?: DeliveryOffer[];
};

export type LiveDeliveryMenu = { products: DeliveryProduct[]; importedAt: string };

/**
 * Delivery catalog for this page. The request store id is FYC, matching the
 * shipped snapshot. A non-empty priced list for that id is the menu. A count
 * floor of 50 rejected the live 49-product catalog. Version and import date
 * are not store signals. A failed read keeps the last good menu in this
 * process, then the shipped snapshot.
 */
export const DELIVERY_STORE_ID = "FYC";
const CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog?store=FYC";

const memory = globalThis as typeof globalThis & { __fycDeliveryLastGood?: LiveDeliveryMenu };

export function resetDeliveryCatalogCache(): void {
  memory.__fycDeliveryLastGood = undefined;
}

export function validDeliveryProducts(raw: unknown): DeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is DeliveryProduct => {
    if (!entry || typeof entry !== "object") return false;
    const product = entry as DeliveryProduct;
    return typeof product.publicProductId === "string"
      && product.publicProductId.length > 0
      && typeof product.name === "string"
      && product.name.trim().length > 0
      && Array.isArray(product.priceOptions)
      && product.priceOptions.length > 0;
  });
}

function shippedMenu(): LiveDeliveryMenu | null {
  const seed = menu as { storeId?: string; importedAt?: string; products?: unknown };
  if (seed.storeId !== DELIVERY_STORE_ID) return null;
  const products = validDeliveryProducts(seed.products);
  if (products.length === 0) return null;
  return { products, importedAt: String(seed.importedAt || "") };
}

const shipped = shippedMenu();

function remember(live: LiveDeliveryMenu): LiveDeliveryMenu {
  memory.__fycDeliveryLastGood = live;
  return live;
}

function lastGood(reason: string): LiveDeliveryMenu {
  const saved = memory.__fycDeliveryLastGood;
  if (saved && saved.products.length > 0) {
    console.warn(`[delivery] ${reason}; serving the last good menu`);
    return saved;
  }
  if (shipped && shipped.products.length > 0) {
    console.warn(`[delivery] ${reason}; serving the shipped menu`);
    return shipped;
  }
  console.warn(`[delivery] ${reason}; no menu`);
  return { products: [], importedAt: "" };
}

/** A same-store priced catalog, or null when the payload cannot be used. */
export function parseCatalogPayload(status: number, data: Record<string, unknown> | null): LiveDeliveryMenu | null {
  if (!data || data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) return null;
  if (data.storeId !== DELIVERY_STORE_ID) return null;
  const products = validDeliveryProducts(data.products);
  if (products.length === 0) return null;
  return { products, importedAt: String(data.importedAt || "") };
}

/** Server loader. Never throws: a bad read returns the last good menu, then the shipped snapshot. */
export async function getDeliveryCatalog(): Promise<LiveDeliveryMenu> {
  try {
    const res = await fetch(CATALOG_URL, { next: { revalidate: 300 }, signal: AbortSignal.timeout(15000) });
    const text = await res.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text) as Record<string, unknown>; } catch { data = null; }
    const parsed = parseCatalogPayload(res.status, data);
    if (parsed) return remember(parsed);
    return lastGood("catalog payload rejected");
  } catch {
    return lastGood("catalog fetch failed");
  }
}
