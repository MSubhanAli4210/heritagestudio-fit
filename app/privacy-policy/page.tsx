import Link from "next/link";
import PolicyPage from "@/components/policies/PolicyPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Learn what information Heritage Studio collects to manage accounts, custom designs, orders, and customer support.",
  canonical: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      <p>
        This policy explains how Heritage Studio collects, uses, and shares personal information when you browse
        the website, create an account, upload a design, place an order, or contact us.
      </p>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Information we collect</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Contact and delivery details, such as your name, email address, phone number, and delivery address.</li>
          <li>Account details needed to create and secure your account.</li>
          <li>Order information, including products, sizes, colours, customizations, coupon use, and order status.</li>
          <li>Design files and related file details that you choose to upload for a custom order.</li>
          <li>Technical information needed to operate the site, protect accounts, and associate guest orders with your browser.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">How we use information</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>To manage accounts, verify email addresses, and help with password recovery.</li>
          <li>To calculate order totals, process orders, arrange delivery, and provide customer support.</li>
          <li>To store and display custom design uploads used for your order.</li>
          <li>To send account and order-related emails and respond to your requests.</li>
          <li>To protect the website, limit abuse, and meet applicable legal obligations.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Cookies and local storage</h2>
        <p className="mt-3">
          The site uses necessary cookies for account sessions and guest-order handling. Your shopping cart is
          stored in your browser&apos;s local storage so it remains available while you shop. Clearing browser
          storage may remove saved cart contents.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Service providers and sharing</h2>
        <p className="mt-3">
          We share only information needed to operate the store and fulfill your requests. Account and order
          records are stored using MongoDB; custom design uploads use Cloudinary; and Resend is used to deliver
          account and order-related emails. When an order is shipped, relevant contact and delivery details may
          be shared with the delivery service. These providers process information to provide their services.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Payment information</h2>
        <p className="mt-3">
          The current checkout collects order and delivery details and does not ask you to enter payment card
          numbers on this website. Cash on delivery is available only in selected locations within Pakistan.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Retention and security</h2>
        <p className="mt-3">
          We retain information for as long as needed to manage your account and orders, provide support, resolve
          disputes, and meet applicable legal obligations. We use reasonable safeguards, but no online service
          can guarantee absolute security.
        </p>
      </section>

      <section>
        <h2 className="font-serif text-xl font-bold text-foreground">Your choices and questions</h2>
        <p className="mt-3">
          Depending on applicable law, you may request access to, correction of, or deletion of personal
          information. Contact us at{" "}
          <a className="font-semibold text-accent underline underline-offset-4" href="mailto:tmoaiz1@gmail.com">
            tmoaiz1@gmail.com
          </a>
          . We may need to verify your identity and may retain information where required by law.
        </p>
        <p className="mt-3">
          We may update this policy as our practices or legal requirements change. For other inquiries, visit our{" "}
          <Link className="font-semibold text-accent underline underline-offset-4" href="/contact">
            contact page
          </Link>
          .
        </p>
      </section>
    </PolicyPage>
  );
}
