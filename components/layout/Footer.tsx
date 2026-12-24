import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/layout/SocialLinks";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop / Collection" },
  { href: "/#our-creations", label: "Our Creations" },
  { href: "/customize", label: "Design Your Own" },
  { href: "/about", label: "About Us" },
];

const supportLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/orders", label: "Order History" },
  { href: "/account", label: "My Account" },
];

export default function Footer() {
  return (
    <footer className="heritage-footer">
      <div className="heritage-footer__inner">
        <div className="heritage-footer__main">
          <div className="heritage-footer__brand">
            <Link href="/" className="heritage-footer__logo-link" aria-label="Heritage Studio home">
              <Image
                src="/icons/HS%20Logo%20%20w.png"
                alt="Heritage Studio"
                width={2234}
                height={599}
                className="heritage-footer__logo"
              />
            </Link>
            <p className="heritage-footer__tagline">Made to express. Designed to belong.</p>
            <p className="heritage-footer__description">
              Discover premium apparel and make every piece your own. Your style, your creativity, your identity.
            </p>
            <SocialLinks
              className="heritage-footer__socials"
              linkClassName="heritage-footer__social-link"
              iconClassName="heritage-footer__social-icon"
            />
          </div>

          <nav className="heritage-footer__column" aria-label="Explore">
            <h2 className="heritage-footer__label">Explore</h2>
            <ul className="heritage-footer__links">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="heritage-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="heritage-footer__column" aria-label="Customer support">
            <h2 className="heritage-footer__label">Customer Support</h2>
            <ul className="heritage-footer__links">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="heritage-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="heritage-footer__column heritage-footer__connected">
            <h2 className="heritage-footer__label">Stay in the Loop.</h2>
            <p className="heritage-footer__description">
              Get updates on new drops, exclusive collections and creative inspiration.
            </p>
            <Link href="/blog" className="heritage-footer__journal">
              Explore the Journal <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="heritage-footer__bottom">
          <p className="heritage-footer__copyright">
            © 2026 HERITAGE STUDIO. ALL RIGHTS RESERVED.
          </p>
          <p className="heritage-footer__motto">DESIGNED TO BE DIFFERENT.</p>
          <nav className="heritage-footer__bottom-links" aria-label="More links">
            <Link href="/contact" className="heritage-footer__link">CONTACT</Link>
            <Link href="/shop" className="heritage-footer__link">COLLECTION</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
