const socialLinks = [
  {
    name: "WhatsApp",
    href: "https://wa.me/message/T73SPPTZJAMUM1",
    icon: "whatsapp",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/heritagestudio.fit?evlk=NWhsc2R6aWNiNjBu",
    icon: "instagram",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1CwMpxcURZ/",
    icon: "facebook",
  },
] as const;

function SocialIcon({ icon }: { icon: (typeof socialLinks)[number]["icon"] }) {
  if (icon === "whatsapp") {
    return (
      <svg className="size-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.1-5.1A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.2 7.8c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .4.3l.8 1.9c.1.2.1.4 0 .6l-.5.6c-.2.2-.3.3-.1.6.3.5.8 1.2 1.6 1.8.8.6 1.5.8 1.8.9.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.4.2.4.4.1.2.1 1.1-.3 1.8-.3.7-1.8 1.3-2.5 1.3-.7 0-1.6-.2-3.4-.9-2.1-.8-3.6-2.8-4-3.4-.3-.5-.8-1.5-.8-2.4 0-.9.5-1.4.7-1.6Z" />
      </svg>
    );
  }

  if (icon === "instagram") {
    return (
      <svg className="size-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg className="size-full" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.5 8.5V6.8c0-.8.5-1 1-1h2.7V2h-3.7C10.7 2 9 4.1 9 6.6v1.9H6v4h3V22h4.5V12.5h3.3l.5-4h-3.8Z" />
    </svg>
  );
}

export default function SocialLinks({
  className = "",
  linkClassName = "",
  iconClassName = "size-5",
  showLabels = false,
}: {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
  showLabels?: boolean;
}) {
  return (
    <div className={className}>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className={linkClassName}
        >
          <span className={iconClassName}>
            <SocialIcon icon={social.icon} />
          </span>
          {showLabels ? <span>{social.name}</span> : <span className="sr-only">{social.name}</span>}
        </a>
      ))}
    </div>
  );
}
