import Link from "next/link";
import PolicyPage from "@/components/policies/PolicyPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: "Review the terms for using Heritage Studio, placing orders, payments, delivery, returns, and original designs.",
  canonical: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      <p>
        By accessing HeritageStudio.fit or placing an order, you agree to these terms. Please review them
        before using the website or purchasing a product.
      </p>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">1. General conditions</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Provide accurate and complete information when placing an order.</li>
          <li>Do not misuse the website or interfere with its operation.</li>
          <li>We may refuse or cancel an order where reasonably necessary and subject to applicable law.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">2. Products and descriptions</h2>
        <p className="mt-3">
          We make reasonable efforts to display product photographs, colours, descriptions, and specifications
          accurately. Actual colours may vary slightly depending on your screen and display device. Some pieces
          feature handmade finishing details, so minor variations may occur.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">3. Pricing and payment</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Prices are shown in the currency displayed on the website.</li>
          <li>Applicable shipping charges and taxes will be communicated during checkout where possible.</li>
          <li>Orders are subject to product availability and payment confirmation or verification.</li>
          <li>Cash on delivery is available only in selected locations within Pakistan.</li>
          <li>We may correct genuine pricing or listing errors before accepting an order, subject to applicable law.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">4. Orders and availability</h2>
        <p className="mt-3">
          Orders are subject to availability and verification. If a product becomes unavailable or an order
          needs clarification, we may contact you to discuss an alternative arrangement or cancellation.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">5. Shipping and delivery</h2>
        <p className="mt-3">
          Delivery availability, charges, and estimates are subject to the shipping details confirmed for your
          order. Estimates are not guaranteed and may change due to courier operations, customs, or circumstances
          outside our reasonable control. See our{" "}
          <Link className="font-semibold text-accent underline underline-offset-4" href="/shipping-and-delivery">
            Shipping &amp; Delivery Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">6. Returns and exchanges</h2>
        <p className="mt-3">
          Returns, exchanges, and refunds are governed by our{" "}
          <Link className="font-semibold text-accent underline underline-offset-4" href="/exchange-and-returns">
            Exchange &amp; Return Policy
          </Link>
          . Please review it before placing an order.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">7. Intellectual property</h2>
        <p className="mt-3">
          Original designs, artwork, graphics, photographs, branding, product descriptions, and website content
          belonging to Heritage Studio are protected by applicable intellectual property laws. Do not copy,
          reproduce, distribute, modify, or use this content commercially without prior written permission.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">8. Liability</h2>
        <p className="mt-3">
          To the extent permitted by applicable law, Heritage Studio is not responsible for indirect or
          consequential losses arising from website use or circumstances beyond our reasonable control. Nothing
          in these terms excludes rights or protections that cannot legally be excluded.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">9. Changes and contact</h2>
        <p className="mt-3">
          We may update these terms when necessary. Revised terms will be published on this page with an updated
          date. For questions, email{" "}
          <a className="font-semibold text-accent underline underline-offset-4" href="mailto:tmoaiz1@gmail.com">
            tmoaiz1@gmail.com
          </a>
          .
        </p>
      </section>
    </PolicyPage>
  );
}
