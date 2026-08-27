import { ArrowUpLeft, Download, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero({
  heroImage,
  profileImage,
  typedName,
  typedRole,
  cvFileUrl,
  onScrollTo,
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    const heroImg = new Image();
    const profileImg = new Image();

    const handleHeroLoad = () => {
      if (mounted) setImageLoaded(true);
    };

    const handleProfileLoad = () => {
      if (mounted) setProfileLoaded(true);
    };

    heroImg.onload = handleHeroLoad;
    profileImg.onload = handleProfileLoad;

    heroImg.src = heroImage;
    profileImg.src = profileImage;

    // التعامل مع الصور الموجودة في cache
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      handleHeroLoad();
    }

    if (profileImg.complete && profileImg.naturalWidth > 0) {
      handleProfileLoad();
    }

    return () => {
      mounted = false;
      heroImg.onload = null;
      profileImg.onload = null;
    };
  }, [heroImage, profileImage]);

  const handleWorkClick = () => {
    onScrollTo("work");
  };

  return (
    <section
      id="top"
      className="hero-section"
      aria-label="القسم الرئيسي"
    >
      <div
        className="hero-backdrop"
        style={{
          backgroundImage: imageLoaded
            ? `url("${heroImage}")`
            : "none",
          opacity: imageLoaded ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
        aria-hidden="true"
      />

      <div
        className="hero-gridline"
        aria-hidden="true"
      />

      <div className="hero-content-wrapper">
        <div className="hero-copy">
          <div className="hero-identity">
            <span className="identity-kicker">
              IDENTITY / DIGITAL CRAFT
            </span>

            <strong
              className="hero-name"
              aria-label={typedName}
            >
              {typedName}
              <i
                aria-hidden="true"
                className="hero-cursor"
              />
            </strong>

            <span className="hero-role">
              {typedRole}
            </span>

            <span
              className="identity-line"
              aria-hidden="true"
            />
          </div>

          <p className="eyebrow">
            <span>01 / 04</span>
            ملف مهني رقمي
          </p>

          <h1>
            نحوّل الفكرة
            <br />
            <em>إلى أثر رقمي.</em>
          </h1>

          <p className="hero-lede">
            أصمم وأطوّر تجارب واجهات واضحة، جريئة، وقابلة
            للاستخدام — من أول sketch إلى آخر سطر كود.
          </p>

          <div className="hero-ctas">
            <button
              type="button"
              className="primary-cta"
              onClick={handleWorkClick}
              aria-label="استعراض الأعمال والمشاريع"
            >
              <span>استعرض الأعمال</span>
              <ArrowUpLeft
                size={18}
                aria-hidden="true"
              />
            </button>

            <a
              className="text-cta"
              href={cvFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="شاهد البروفايل الكامل في صفحة جديدة"
            >
              شاهد البروفايل الكامل
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div
            className="hero-microcopy"
            aria-hidden="true"
          >
            <span>DESIGN × CODE</span>
            <span>CAIRO / REMOTE</span>
          </div>
        </div>

        <div className="portrait-stage">
          <div className="portrait-frame">
            <div
              className="portrait-orbit orbit-one"
              aria-hidden="true"
            />

            <div
              className="portrait-orbit orbit-two"
              aria-hidden="true"
            />

            {!profileLoaded && (
              <div
                className="portrait-placeholder"
                aria-hidden="true"
              >
                <Sparkles size={32} />
              </div>
            )}

            <img
              src={profileImage}
              alt="صورة محسن طارق المهنية"
              className={
                profileLoaded
                  ? "portrait-image-loaded"
                  : "portrait-image-loading"
              }
              loading="eager"
              decoding="async"
              onLoad={() => setProfileLoaded(true)}
              onError={() => setProfileLoaded(false)}
            />

            <div className="portrait-label">
              <span>PROFILE / 01</span>
              <span>ملف بصري</span>
            </div>
          </div>

          <a
            className="cv-download portrait-cv"
            href={cvFileUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            aria-label="تحميل السيرة الذاتية"
          >
            <Download
              size={16}
              aria-hidden="true"
            />

            <span>تحميل السيرة الذاتية</span>

            <ArrowUpLeft
              size={16}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <div
        className="side-note"
        aria-hidden="true"
      >
        ابنِ مهاراتك
        <br />
        <b>وابنِ مستقبلك</b>
        <span>↘</span>
      </div>

      <div
        className="hero-decorations"
        aria-hidden="true"
      >
        <div className="hero-dot hero-dot-1" />
        <div className="hero-dot hero-dot-2" />
        <div className="hero-dot hero-dot-3" />
      </div>
    </section>
  );
}