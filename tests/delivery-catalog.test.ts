import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { getDeliveryCatalog, parseCatalogPayload, resetDeliveryCatalogCache, validDeliveryProducts } from "../app/delivery/deliveryCatalog.ts";

const STORE = "FYC";
const LIVE_IMPORTED_AT = "2026-11-25T00:00:13.239Z";

function product(id: string) {
  return { publicProductId: id, name: `Strain ${id}`, tier: "Exotics", priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }] };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: LIVE_IMPORTED_AT,
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

describe("delivery catalog loader", { concurrency: false }, () => {
test("a 49-product catalog is the live menu", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
  try {
    const menu = await getDeliveryCatalog();
    assert.equal(menu.products.length, 49);
    assert.equal(menu.importedAt, LIVE_IMPORTED_AT);
    assert.equal(menu.products[0]?.publicProductId, "p1");
    const parsed = parseCatalogPayload(200, catalog(49));
    assert.equal(parsed?.products.length, 49);
    assert.equal(parseCatalogPayload(200, catalog(1))?.products.length, 1);
    assert.equal(parseCatalogPayload(200, catalog(0)), null);
    assert.equal(parseCatalogPayload(500, catalog(49)), null);
    assert.equal(parseCatalogPayload(200, catalog(49, { storeId: "OTHER" })), null);
    assert.equal(parseCatalogPayload(200, catalog(49, { ok: false })), null);
    assert.equal(parseCatalogPayload(200, { code: "STORE_NOT_FOUND", ok: false }), null);
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("a failed fetch keeps the last good menu, or the shipped snapshot", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    const live = await getDeliveryCatalog();
    assert.equal(live.products.length, 49);

    globalThis.fetch = (async () => { throw new Error("network"); }) as typeof fetch;
    const kept = await getDeliveryCatalog();
    assert.equal(kept.products.length, 49);
    assert.equal(kept.importedAt, live.importedAt);
    assert.equal(kept.products[0]?.publicProductId, "p1");

    globalThis.fetch = mockFetch(catalog(49, { storeId: "ZZZ99", importedAt: "2099-01-01T00:00:00.000Z" })) as typeof fetch;
    const wrongStore = await getDeliveryCatalog();
    assert.equal(wrongStore.importedAt, LIVE_IMPORTED_AT);
    assert.equal(wrongStore.products.some((item) => item.publicProductId === "other-store"), false);

    globalThis.fetch = mockFetch("{not json", 200) as typeof fetch;
    const badJson = await getDeliveryCatalog();
    assert.equal(badJson.products.length, 49);

    resetDeliveryCatalogCache();
    globalThis.fetch = (async () => { throw new Error("network"); }) as typeof fetch;
    const shipped = await getDeliveryCatalog();
    assert.ok(shipped.products.length > 49);
    assert.notEqual(shipped.importedAt, LIVE_IMPORTED_AT);
    assert.equal(shipped.products.some((item) => item.name === "APPLE KUSH"), true);
    assert.equal(shipped.products.some((item) => item.name === "AMNESIA MAC"), false);
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("rows without a price are dropped", () => {
  const kept = validDeliveryProducts([
    product("ok"),
    { publicProductId: "x", name: "No price" },
    { publicProductId: "", name: "Blank", priceOptions: [{ key: "a", label: "28g", price: 1 }] },
  ]);
  assert.deepEqual(kept.map((item) => item.publicProductId), ["ok"]);
});
});
