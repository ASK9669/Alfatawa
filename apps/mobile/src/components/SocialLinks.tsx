import { useLanguage } from "../context/LanguageContext";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/profile.php?id=100084981543645",
    className: "social-link-facebook",
    icon: (
      <svg viewBox="0 0 24 24" focusable="false">
        <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@drjibrilqamar12",
    className: "social-link-tiktok",
    icon: (
      <svg viewBox="0 0 24 24" focusable="false">
        <path
          d="M15.5 3.5c.3 2.2 1.5 3.6 3.7 3.9v2.8a8.4 8.4 0 0 1-3.7-1v6.2a5.8 5.8 0 1 1-5.8-5.8c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.5 2.6V3.5h3.3z"
          fill="#25f4ee"
          transform="translate(-1 0)"
        />
        <path
          d="M15.5 3.5c.3 2.2 1.5 3.6 3.7 3.9v2.8a8.4 8.4 0 0 1-3.7-1v6.2a5.8 5.8 0 1 1-5.8-5.8c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.5 2.6V3.5h3.3z"
          fill="#fe2c55"
          transform="translate(1 0)"
        />
        <path d="M15.5 3.5c.3 2.2 1.5 3.6 3.7 3.9v2.8a8.4 8.4 0 0 1-3.7-1v6.2a5.8 5.8 0 1 1-5.8-5.8c.3 0 .7 0 1 .1v3.1a2.8 2.8 0 1 0 1.5 2.6V3.5h3.3z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/drjibrilkemerofficial",
    className: "social-link-telegram",
    icon: (
      <svg viewBox="0 0 24 24" focusable="false">
        <path fill="currentColor" d="m22 3-3.2 18.1c-.2 1.3-1 1.6-2 .9l-5.3-3.9-2.6 2.5c-.3.3-.6.6-1.2.6l.4-5.4 9.9-8.9c.4-.4-.1-.6-.6-.2L7.1 15.1l-5.2-1.6c-1.1-.3-1.1-1.1.2-1.6L21 3.1c.9-.3 1.7.2 1 0z" />
      </svg>
    ),
  },
];

function SocialLinks() {
  const { t } = useLanguage();

  return (
    <section className="social-links" aria-label={t("socialMedia")}>
      <h2>{t("socialMediaTitle")}</h2>
      <nav
        className="social-links-list"
        aria-label={t("socialMediaLinks")}
      >
        {socialLinks.map((link) => (
          <a
            className={`social-link ${link.className}`}
            href={link.href}
            key={link.name}
            aria-label={link.name}
            title={link.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="social-link-icon" aria-hidden="true">
              {link.icon}
            </span>
          </a>
        ))}
      </nav>
    </section>
  );
}

export default SocialLinks;
