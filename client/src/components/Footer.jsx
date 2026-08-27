import {
  ArrowUp,
  Github,
  Heart,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";

const SOCIAL_LINKS = [
  {
    href: "https://github.com",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "https://www.instagram.com",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://wa.me/201096295395",
    label: "واتساب",
    icon: MessageCircle,
    className: "footer-social-whatsapp",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="site-footer"
      role="contentinfo"
      dir="rtl"
    >
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="footer-name">
              محسن طارق
            </span>

            <span className="footer-tagline">
              مصمم ومطور واجهات
            </span>
          </div>

          <nav
            className="footer-social"
            aria-label="روابط التواصل الاجتماعي"
          >
            {SOCIAL_LINKS.map(
              ({
                href,
                label,
                icon: Icon,
                className = "",
              }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`footer-social-link ${className}`.trim()}
                >
                  <Icon
                    size={20}
                    aria-hidden="true"
                  />
                </a>
              )
            )}
          </nav>
        </div>

        <div
          className="footer-divider"
          aria-hidden="true"
        />

        <div className="footer-bottom">
          <div className="footer-copyright">
            <span>
              © {currentYear} محسن طارق
            </span>

            <span
              className="footer-heart"
              aria-hidden="true"
            >
              <Heart
                size={14}
                className="footer-heart-icon"
              />
            </span>

            <span>
              صُمم ليُستخدم، لا ليُعرض فقط
            </span>
          </div>

          <button
            type="button"
            className="footer-location"
            onClick={handleBackToTop}
            aria-label="العودة إلى أعلى الصفحة"
          >
            <span>القاهرة · عن بُعد</span>

            <ArrowUp
              size={16}
              className="footer-arrow"
              aria-hidden="true"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          className="footer-back-to-top"
          aria-label="العودة إلى أعلى الصفحة"
        >
          <ArrowUp
            size={20}
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}