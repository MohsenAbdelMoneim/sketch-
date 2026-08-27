import { Menu, X, Sun, Moon, User, Briefcase, MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Header({
  menuOpen,
  onMenuToggle,
  onScrollTo,
  theme,
  onThemeToggle,
  brandMark,
}) {
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  const navItems = [
    { id: "services", label: "المهارات", icon: User },
    { id: "work", label: "المشاريع", icon: Briefcase },
    { id: "contact", label: "لنتحدث", icon: MessageCircle },
  ];

  // إغلاق القائمة بـ Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onMenuToggle();
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, onMenuToggle]);

  // التحكم في الـ focus عند فتح القائمة
  useEffect(() => {
    if (!menuOpen || !navRef.current) return;

    const focusableElements = navRef.current.querySelectorAll(
      'button, a, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];

    if (firstElement) {
      requestAnimationFrame(() => firstElement.focus());
    }
  }, [menuOpen]);

  // منع تمرير الصفحة أثناء فتح القائمة على الموبايل
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const handleNavigation = (id) => {
    onScrollTo(id);
  };

  const handleBrandClick = () => {
    onScrollTo("top");
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onMenuToggle();
    }
  };

  return (
    <header className="topbar" role="banner">
      <button
        type="button"
        className="brand"
        onClick={handleBrandClick}
        aria-label="العودة إلى بداية الصفحة"
      >
        <img
          src={brandMark}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />

        <span>
          <strong className="brand-name">محسن طارق</strong>
          <small>مصمم · مطور واجهات</small>
        </span>
      </button>

      <nav
        ref={navRef}
        id="main-navigation"
        className={`nav-links ${menuOpen ? "is-open" : ""}`}
        aria-label="التنقل الرئيسي"
        aria-hidden={!menuOpen}
      >
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            onClick={() => handleNavigation(id)}
            className="nav-link"
            tabIndex={menuOpen ? 0 : -1}
          >
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="top-actions">
        <a
          className="profile-link"
          href="https://mohsenabdelmoneim.github.io/cv/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="فتح البروفايل في صفحة جديدة"
        >
          البروفايل ↗
        </a>

        <span
          className="availability"
          aria-label="متاح للعمل على مشروع جديد"
        >
          <i aria-hidden="true" />
          متاح لمشروع جديد
        </span>

        <button
          type="button"
          className="theme-toggle"
          onClick={onThemeToggle}
          aria-label={
            theme === "dark"
              ? "تفعيل الوضع الفاتح"
              : "تفعيل الوضع الداكن"
          }
          aria-pressed={theme === "light"}
        >
          {theme === "dark" ? (
            <Sun size={16} aria-hidden="true" />
          ) : (
            <Moon size={16} aria-hidden="true" />
          )}

          <span className="theme-label">
            {theme === "dark" ? "فاتح" : "داكن"}
          </span>
        </button>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          onClick={onMenuToggle}
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}

          <span className="menu-label">
            {menuOpen ? "إغلاق" : "قائمة"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
      )}
    </header>
  );
}