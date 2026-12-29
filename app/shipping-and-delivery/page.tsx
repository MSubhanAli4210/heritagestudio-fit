import Link from "next/link";
import PolicyPage from "@/components/policies/PolicyPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Shipping & Delivery Policy",
  description: "Review how Heritage Studio confirms delivery availability, shipping charges, cash-on-delivery locations, and delivery estimates.",
  canonical: "/shipping-and-delivery",
});

export default function ShippingAndDeliveryPage() {
  return (
    <PolicyPage title="Shipping & Delivery Policy">
      <p>
        We arrange delivery using the information provided with your order. Availability and delivery details
        depend on the destination and will be confirmed for your order.
      </p>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Delivery availability and charges</h2>
        <p className="mt-3">
          Available delivery destinations and any applicable shipping charges or taxes will be communicated
          during checkout where possible, or confirmed with you before dispatch. Cash on delivery is available
          only in selected locations within Pakistan.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Processing and delivery estimates</h2>
        <p className="mt-3">
          Orders are subject to availability and verification. We will contact you if an order needs
          clarification. Delivery estimates are not guaranteed and may vary due to courier operations, the
          destination, customs procedures, or other circumstances beyond our reasonable control.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Delivery details</h2>
        <p className="mt-3">
          Please provide a complete and accurate name, phone number, and delivery address. If you need to update
          your details after placing an order, contact us as soon as possible. Changes may not be possible once
          an order has been dispatched.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Problems with an order</h2>
        <p className="mt-3">
          If your item arrives damaged, defective, or incorrect, see our{" "}
          <Link className="font-semibold text-accent underline underline-offset-4" href="/exchange-and-returns">
            Exchange &amp; Return Policy
          </Link>
          . For delivery questions, email{" "}
          <a className="font-semibold text-accent underline underline-offset-4" href="mailto:tmoaiz1@gmail.com">
            tmoaiz1@gmail.com
          </a>
          .
        </p>
      </section>
    </PolicyPage>
  );
}
