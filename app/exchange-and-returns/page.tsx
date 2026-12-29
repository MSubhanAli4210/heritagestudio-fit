import Link from "next/link";
import PolicyPage from "@/components/policies/PolicyPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Exchange & Return Policy",
  description: "Read Heritage Studio's 7-day return and exchange window, eligibility requirements, damaged-item process, and refund information.",
  canonical: "/exchange-and-returns",
});

export default function ExchangeAndReturnsPage() {
  return (
    <PolicyPage title="Exchange & Return Policy">
      <p>
        You may request a return or exchange within 7 days of receiving your order, subject to the eligibility
        conditions below.
      </p>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Eligibility</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>The product must be unused, unworn, and unwashed.</li>
          <li>The product must be in its original condition.</li>
          <li>Original packaging and proof of purchase may be required.</li>
          <li>The request must be submitted within 7 days of delivery.</li>
          <li>Products showing wear, washing, alteration, or customer-caused damage may not qualify.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Damaged, defective, or incorrect items</h2>
        <p className="mt-3">
          Contact us within 7 days of delivery. Include your order number, a description of the issue, and clear
          photographs or video showing the problem. Our team will review your request and communicate the
          available resolution.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Exchanges</h2>
        <p className="mt-3">
          Exchanges depend on product and size availability. If the requested size or product is unavailable,
          we will discuss an alternative solution. Please receive approval and return instructions from our team
          before sending an item back.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Refunds</h2>
        <p className="mt-3">
          Approved refunds will be processed through the original payment method where possible, or another
          mutually agreed method. Processing times may vary depending on the payment provider or financial
          institution.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Handmade details</h2>
        <p className="mt-3">
          Some pieces feature personal handmade finishing details. Minor variations may occur and contribute to
          each piece&apos;s individual character. Such variations are not automatically considered defects.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Request a return or exchange</h2>
        <p className="mt-3">
          Email your request to{" "}
          <a className="font-semibold text-accent underline underline-offset-4" href="mailto:tmoaiz1@gmail.com">
            tmoaiz1@gmail.com
          </a>
          . Please do not send a product back without receiving confirmation and return instructions. See our{" "}
          <Link className="font-semibold text-accent underline underline-offset-4" href="/terms-and-conditions">
            Terms &amp; Conditions
          </Link>
          .
        </p>
      </section>
    </PolicyPage>
  );
}
