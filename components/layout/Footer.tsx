import Image from "next/image";
import Link from "next/link";
import SocialLinks from "@/components/layout/SocialLinks";

const footerLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/customize", label: "Customize" },
  { href: "/blog", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground px-[7%] py-[50px] text-background">
      <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:items-start md:gap-14">
        <div>
          <Image
            src="/icons/HS%20Logo%20%20w.png"
            alt="Heritage Studio"
            width={2234}
            height={599}
            className="mb-2 h-auto w-[145px]"
          />
          <p className="font-serif text-[13px] italic text-black">Wear Your Own Expression.</p>
        </div>

        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[2px] text-[#aaa295]">EXPLORE</p>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit border-b border-transparent pb-1 transition hover:border-accent hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[2px] text-[#aaa295]">CONNECT WITH US</p>
          <SocialLinks
            className="flex flex-wrap gap-3"
            linkClassName="flex items-center gap-2 rounded-full border border-[#aaa295]/60 px-3 py-2 text-xs transition hover:border-background hover:bg-background hover:text-foreground"
            iconClassName="size-4"
            showLabels
          />
        </div>
      </div>

      <div className="mt-10 border-t border-[#aaa295]/30 pt-5 text-[11px] text-[#aaa295]">
        © 2026 Heritage Studio. All rights reserved.
      </div>
    </footer>
  );
}
