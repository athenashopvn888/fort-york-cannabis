import Image from "next/image";
import Link from "next/link";
import {
  formatItemPrice,
  getProductImage,
  getProductPath,
  type ItemProduct,
} from "../lib/products";
import { STORE_NAP } from "../lib/storeNap";
import styles from "./NativeCigarettesAdditive.module.css";

function isCigaretteCategory(category: string | null | undefined) {
  const value = category?.trim().toUpperCase() ?? "";
  return value === "CIGARETTE" || value === "CIGARETTES";
}

export function cigaretteProductsFromLiveMenu(items: readonly ItemProduct[]) {
  return items.filter((item) => isCigaretteCategory(item.category) && item.slug);
}

function productHref(product: ItemProduct) {
  return product.slug ? getProductPath(product) : "/items/cigarettes";
}

export default function NativeCigarettesAdditive({
  products,
}: {
  products: readonly ItemProduct[];
}) {
  const liveProducts = cigaretteProductsFromLiveMenu(products);

  return (
    <div className={styles.stack}>
      <nav className={styles.crumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Native Cigarettes Fort York</span>
      </nav>

      <section className={styles.panel} aria-labelledby="live-cigarette-grid-heading">
        <h2 id="live-cigarette-grid-heading">Live cigarette menu near Fort York and CityPlace</h2>
        <p>
          These cards come from the same live Fort York Cannabis menu loader used by the cigarette category.
          Names and prices stay on the feed. A listing is not a stock promise.
        </p>
        {liveProducts.length > 0 ? (
          <div className={styles.grid} aria-label="Live cigarette products">
            {liveProducts.map((product) => {
              const price = formatItemPrice(product.price);
              return (
                <article key={`${product.sku}-${product.slug}`} className={styles.card}>
                  <Link href={productHref(product)} className={styles.imageWrap} aria-label={`View ${product.name}`}>
                    <Image
                      src={getProductImage(product)}
                      alt={`${product.name} at Fort York Cannabis`}
                      width={360}
                      height={280}
                      sizes="(max-width: 760px) 46vw, 240px"
                    />
                  </Link>
                  <div className={styles.cardBody}>
                    <h3>{product.name}</h3>
                    <strong>{price || "Price on the live menu"}</strong>
                    <Link href={productHref(product)}>View listing</Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <p>The live cigarette feed is empty or gated right now. Open the cigarette category for the current shelf.</p>
            <Link href="/items/cigarettes">Browse the cigarette category</Link>
          </div>
        )}
        <p className={styles.menuLink}>
          <Link href="/items/cigarettes">Open the full cigarette category</Link>
        </p>
      </section>

      <section className={styles.panel} aria-labelledby="packs-cartons-heading">
        <h2 id="packs-cartons-heading">Packs and cartons only</h2>
        <p>
          Fort York Cannabis sells cigarettes as packs and cartons only. Adults 19+ with valid photo ID.
          Check the live cards above for the packs and cartons listed today.
        </p>
      </section>

      <section className={styles.panel} aria-labelledby="visit-delivery-heading">
        <h2 id="visit-delivery-heading">Visit Fort York Blvd / CityPlace</h2>
        <p>
          <strong>{STORE_NAP.brand}</strong>
          <br />
          {STORE_NAP.streetAddress}, {STORE_NAP.addressLocality}, {STORE_NAP.addressRegion} {STORE_NAP.postalCode}
          <br />
          Open 24 hours daily
          <br />
          <a href={STORE_NAP.telHref}>{STORE_NAP.phoneDisplay}</a>
        </p>
        <p>
          Walk in at 38 Fort York Blvd in the Fort York Blvd / CityPlace pocket of Downtown Toronto.
          The counter is open 24 hours daily. Cannabis delivery details are on the{" "}
          <Link href="/delivery">delivery page</Link>. Call{" "}
          <a href={STORE_NAP.telHref}>{STORE_NAP.phoneDisplay}</a> to confirm a pack or carton before you leave.
        </p>
        <p>
          <Link href="/visit">Map and first visit</Link>
          {" · "}
          <Link href="/hours">Hours</Link>
        </p>
      </section>
    </div>
  );
}
