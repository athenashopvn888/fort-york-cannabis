"use client";

import DeliveryCatalog from "./DeliveryCatalog";
import type { DeliveryProduct } from "./deliveryCatalog";
import IdVerificationChat from "./IdVerificationChat";
import "./delivery-experience.css";

export default function DeliveryContent({ products }: { products: DeliveryProduct[] }) {
  return (
    <div className="fyc-delivery-scope">
      <DeliveryCatalog products={products} />
      <IdVerificationChat />
    </div>
  );
}
