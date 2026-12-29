import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductInformationAccordion({ product }: { product: Product }) {
  return (
    <section className="product-information" aria-label="Additional product information">
      <details className="product-information__item">
        <summary className="product-information__summary">Size guide</summary>
        <div className="product-information__content">
          <p>
            Available sizes: <strong>{product.sizes.join(", ")}</strong>
          </p>
          <p>
            Need help choosing a size? <Link href="/contact">Contact the studio</Link>.
          </p>
        </div>
      </details>

      <details className="product-information__item">
        <summary className="product-information__summary">Product details &amp; composition</summary>
        <div className="product-information__content">
          <p>{product.description}</p>
          {product.details?.length ? (
            <ul>
              {product.details.map((detail, index) => (
                <li key={`${detail}-${index}`}>{detail}</li>
              ))}
            </ul>
          ) : (
            <p>Composition information is not listed for this product. Contact the studio for details.</p>
          )}
        </div>
      </details>

      <details className="product-information__item">
        <summary className="product-information__summary">Deliveries &amp; returns</summary>
        <div className="product-information__content">
          <p>
            For delivery estimates, shipping charges, or return questions, please{" "}
            <Link href="/contact">contact the studio</Link> before ordering.
          </p>
        </div>
      </details>
    </section>
  );
}
