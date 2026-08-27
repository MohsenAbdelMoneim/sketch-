import { useCallback, useEffect, useMemo, useState, useRef } from "react";
import {
  ArrowUpLeft,
  Code2,
  Figma,
  Github,
  Instagram,
  Linkedin,
  MessageCircle,
  Palette,
  Sparkles,
} from "lucide-react";

import ContactForm from "../components/ContactForm";
import ProjectsSection from "../components/ProjectsSection";
import ProjectModal from "../components/ProjectModal";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";

const STORAGE_KEYS = {
  theme: "portfolio-theme",
  filter: "portfolio-project-filter",
};

// الصور
const profileImage = "/imge/download.jpg";
const heroImage = "/imge/download (1).jpg";
const cvFileUrl = "https://mohsenabdelmoneim.github.io/cv/";

// صورتك الشخصية تظهر في الـ Header بدل الـ Brand Mark
const brandMark = "/imge/download.jpg";

const projectGymLoginImage = "/imge/نموذج تسجيل دخول.png";

const projectLearningRealImage = "/imge/منصة تعليم JavaScript - للمبتدئين.png";

const projectNoveRealImage = "/imge/NØVÊ .png";

const projectGymProRealImage = "/imge/my-app.png";

const brandingImage = projectNoveRealImage;

const skills = [
  {
    icon: Code2,
    index: "01",
    title: "تطوير الواجهات",
    copy: "HTML، CSS، JavaScript، React، Tailwind CSS",
    tone: "violet",
  },
  {
    icon: Palette,
    index: "02",
    title: "تصميم UI/UX",
    copy: "بحث المستخدم، النماذج الأولية، واجهات تحترم السياق",
    tone: "blue",
  },
  {
    icon: Sparkles,
    index: "03",
    title: "الهوية البصرية",
    copy: "أنظمة ألوان، مكونات، ولغة مرئية تمنح المنتج حضورًا",
    tone: "violet",
  },
  {
    icon: Figma,
    index: "04",
    title: "من الفكرة إلى المنتج",
    copy: "تنظيم، اختبار، وتسليم واضح يختصر المسافة بين الفريق والمستخدم",
    tone: "blue",
  },
];

const projects = [
  {
    number: "01",
    title: "GymZone — تسجيل الدخول",
    tag: "FITNESS UI",
    category: "fitness",
    image: projectGymLoginImage,
    url: "https://form-u8pa.vercel.app/",
    copy: "واجهة دخول رياضية بسيطة ومباشرة، مصممة لتقليل الاحتكاك قبل بدء التجربة.",
    technologies: ["HTML", "CSS", "JavaScript", "Form UX"],
  },
  {
    number: "02",
    title: "منصة تعليم JavaScript",
    tag: "EDTECH",
    category: "education",
    image: projectLearningRealImage,
    url: "https://learing-livid.vercel.app/",
    copy: "منصة تعليمية عربية للمبتدئين تجمع الدروس والأمثلة والاختبارات التفاعلية في مسار واضح.",
    technologies: ["HTML", "CSS", "JavaScript", "Interactive Quizzes"],
  },
  {
    number: "03",
    title: "NØVÊ Style — متجر ملابس",
    tag: "E-COMMERCE",
    category: "ecommerce",
    image: brandingImage,
    url: "https://mohsenabdelmoneim.github.io/brand/index.html",
    copy: "تجربة متجر أزياء بهوية جريئة، وتصفح للمجموعات وخيارات للتخصيص والشراء.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"],
  },
  {
    number: "04",
    title: "GymZone — تجربة متطورة",
    tag: "FITNESS PRODUCT",
    category: "fitness",
    image: projectGymProRealImage,
    url: "https://snazzy-marshmallow-1282a2.netlify.app/",
    copy: "نسخة متطورة من تجربة GymZone، بواجهة دخول داكنة وتفاصيل تفاعلية موجهة للأداء.",
    technologies: ["HTML", "CSS", "JavaScript", "Micro-interactions"],
  },
];

const filters = [
  { id: "all", label: "الكل" },
  { id: "ecommerce", label: "التجارة الإلكترونية" },
  { id: "education", label: "التعليم" },
  { id: "fitness", label: "اللياقة البدنية" },
];

const VALID_FILTERS = new Set(filters.map((filter) => filter.id));

const getStoredValue = (key, fallback) => {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const getInitialTheme = () => {
  const storedTheme = getStoredValue(STORAGE_KEYS.theme, "dark");
  return storedTheme === "light" ? "light" : "dark";
};

const getInitialFilter = () => {
  const storedFilter = getStoredValue(STORAGE_KEYS.filter, "all");
  return VALID_FILTERS.has(storedFilter) ? storedFilter : "all";
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState(getInitialFilter);
  const [formStatus, setFormStatus] = useState("idle");
  const [theme, setTheme] = useState(getInitialTheme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [typedName, setTypedName] = useState("");
  const [typedRole, setTypedRole] = useState("");

  const nameTimersRef = useRef({
    nameTimer: null,
    roleTimer: null,
  });

  const formTimeoutRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;

    return projects.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter]);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");

    try {
      window.localStorage.setItem(
        STORAGE_KEYS.theme,
        theme
      );
    } catch {
      // Ignore storage errors.
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.filter,
        activeFilter
      );
    } catch {
      // Ignore storage errors.
    }
  }, [activeFilter]);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const documentElement = document.documentElement;

        const maxScroll =
          documentElement.scrollHeight -
          window.innerHeight;

        const progress =
          maxScroll > 0
            ? Math.min(
                100,
                Math.max(
                  0,
                  (window.scrollY / maxScroll) * 100
                )
              )
            : 0;

        setScrollProgress(progress);
        setShowBackToTop(window.scrollY > 420);

        ticking = false;
      });
    };

    updateScroll();

    window.addEventListener(
      "scroll",
      updateScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateScroll
      );

      window.removeEventListener(
        "resize",
        updateScroll
      );
    };
  }, []);

  useEffect(() => {
    const name = "محسن طارق";
    const role = "مصمم ومطور واجهات";

    let nameIndex = 0;
    let roleIndex = 0;

    const nameTimer = window.setInterval(() => {
      nameIndex += 1;

      setTypedName(
        name.slice(0, nameIndex)
      );

      if (nameIndex >= name.length) {
        window.clearInterval(nameTimer);
        nameTimersRef.current.nameTimer = null;
      }
    }, 105);

    const roleTimer = window.setInterval(() => {
      roleIndex += 1;

      setTypedRole(
        role.slice(0, roleIndex)
      );

      if (roleIndex >= role.length) {
        window.clearInterval(roleTimer);
        nameTimersRef.current.roleTimer = null;
      }
    }, 80);

    nameTimersRef.current = {
      nameTimer,
      roleTimer,
    };

    return () => {
      if (nameTimersRef.current.nameTimer) {
        window.clearInterval(
          nameTimersRef.current.nameTimer
        );
      }

      if (nameTimersRef.current.roleTimer) {
        window.clearInterval(
          nameTimersRef.current.roleTimer
        );
      }
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll(
        ".reveal-on-scroll"
      )
    );

    if (!elements.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add(
            "is-visible"
          );

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    elements.forEach((element) =>
      observer.observe(element)
    );

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [selectedProject]);

  useEffect(() => {
    if (formStatus === "idle") {
      return undefined;
    }

    if (formTimeoutRef.current) {
      window.clearTimeout(
        formTimeoutRef.current
      );
    }

    formTimeoutRef.current =
      window.setTimeout(() => {
        setFormStatus("idle");
        formTimeoutRef.current = null;
      }, 4000);

    return () => {
      if (formTimeoutRef.current) {
        window.clearTimeout(
          formTimeoutRef.current
        );

        formTimeoutRef.current = null;
      }
    };
  }, [formStatus]);

  const handleContactSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      const form = event.currentTarget;

      if (!(form instanceof HTMLFormElement)) {
        return;
      }

      setFormStatus("loading");

      const formData = new FormData(form);

      const payload =
        Object.fromEntries(
          formData.entries()
        );

      try {
        const response = await fetch(
          "/api/contact",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
              Accept:
                "application/json",
            },
            body: JSON.stringify(payload),
          }
        );

        if (!response.ok) {
          throw new Error(
            "contact_failed"
          );
        }

        setFormStatus("success");
        form.reset();
      } catch {
        setFormStatus("error");
      }
    },
    []
  );

  const scrollTo = useCallback((id) => {
    const element =
      document.getElementById(id);

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const handleThemeToggle = useCallback(() => {
    setTheme((currentTheme) =>
      currentTheme === "dark"
        ? "light"
        : "dark"
    );
  }, []);

  const handleMenuToggle = useCallback(() => {
    setMenuOpen(
      (currentState) => !currentState
    );
  }, []);

  const handleFilterChange = useCallback(
    (filterId) => {
      if (!VALID_FILTERS.has(filterId)) {
        return;
      }

      setActiveFilter(filterId);
    },
    []
  );

  return (
    <main
      className="site-shell"
      dir="rtl"
    >
      <div
        className="reading-progress"
        role="progressbar"
        aria-label="نسبة التقدم في قراءة الصفحة"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(
          scrollProgress
        )}
      >
        <span
          style={{
            transform: `scaleX(${
              scrollProgress / 100
            })`,
          }}
        />
      </div>

      <div
        className="grain"
        aria-hidden="true"
      />

      <Header
        menuOpen={menuOpen}
        onMenuToggle={handleMenuToggle}
        onScrollTo={scrollTo}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        brandMark={brandMark}
      />

      <Hero
        heroImage={heroImage}
        profileImage={profileImage}
        brandMark={brandMark}
        typedName={typedName}
        typedRole={typedRole}
        cvFileUrl={cvFileUrl}
        onScrollTo={scrollTo}
      />

      <section
        id="services"
        className="services-section section-pad reveal-on-scroll"
      >
        <div className="section-intro">
          <p className="eyebrow">
            <span>02 / 04</span> ملف القدرات
          </p>

          <h2>
            أدوات واضحة
            <br />
            <em>لأفكار أكبر.</em>
          </h2>

          <p>
            لا أبدأ من القوالب. أبدأ من السؤال الصحيح،
            ثم أبني نظامًا يعيش مع منتجك.
          </p>

          <div className="decision-note">
            <span>DESIGN DECISION</span>
            <strong>
              الوضوح قبل اللمعان.
            </strong>
            <small>
              كل اختيار بصري يجب أن يخدم الاستخدام.
            </small>
          </div>
        </div>

        <div className="skill-list">
          {skills.map(
            ({
              icon: Icon,
              index,
              title,
              copy,
              tone,
            }) => (
              <article
                className={`skill-row ${tone}`}
                key={index}
              >
                <span className="skill-index">
                  {index}
                </span>

                <Icon aria-hidden="true" />

                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>

                <ArrowUpLeft
                  className="row-arrow"
                  aria-hidden="true"
                />
              </article>
            )
          )}
        </div>
      </section>

      <ProjectsSection
        projects={projects}
        filteredProjects={
          filteredProjects
        }
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={
          handleFilterChange
        }
        onOpenProject={
          setSelectedProject
        }
      />

      <section
        id="testimonials"
        className="testimonials-section section-pad reveal-on-scroll"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span>04 / 05</span> صوت العميل
            </p>

            <h2>
              آراء <em>موثقة.</em>
            </h2>
          </div>

          <p>
            نضيف هنا شهادات العملاء المعتمدة بعد استلامها،
            بلا اقتباسات مجهولة أو نتائج غير موثقة.
          </p>
        </div>

        <div className="testimonial-empty">
          <div
            className="testimonial-orbit"
            aria-hidden="true"
          >
            <span>✦</span>
            <span>✦</span>
            <span>✦</span>
          </div>

          <div>
            <span className="status-chip">
              بانتظار الشهادة الأولى
            </span>

            <h3>
              تجارب حقيقية
              <br />
              <em>
                تستحق أن تُروى.
              </em>
            </h3>

            <p>
              أرسل نصوص آراء العملاء ومعلوماتهم
              المعتمدة، وسأحوّلها إلى بطاقات متحركة
              داخل هذا القسم.
            </p>
          </div>

          <a
            className="secondary-cta"
            href="https://wa.me/201096295395?text=أرغب%20في%20إضافة%20شهادة%20عميل%20موثقة"
            target="_blank"
            rel="noopener noreferrer"
          >
            إرسال شهادة موثقة ↗
          </a>
        </div>
      </section>

      <section
        id="contact"
        className="contact-section section-pad reveal-on-scroll"
      >
        <div className="contact-panel">
          <div>
            <p className="eyebrow">
              <span>04 / 04</span> افتح ملفًا جديدًا
            </p>

            <h2>
              لنبنِ شيئًا
              <br />
              <em>
                عظيمًا معًا.
              </em>
            </h2>

            <p>
              لديك فكرة، منتج، أو حتى سؤال أولي؟
              أرسل لي ما لديك، وسأعود إليك بخطوة عملية واضحة.
            </p>
          </div>

          <div className="contact-actions">
            <div className="contact-cta-row">
              <a
                className="primary-cta"
                href="https://wa.me/201096295395"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                واتساب مباشر
              </a>

              <a
                className="secondary-cta"
                href="tel:01096295395"
              >
                اتصال هاتفي{" "}
                <span dir="ltr">
                  01096295395
                </span>
              </a>
            </div>

            <div className="contact-details">
              <a
                href={cvFileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                mohsenabdelmoneim.github.io/cv/
              </a>

              <span>
                أو عبر الشبكات
              </span>

              <div>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Github"
                >
                  <Github aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin aria-hidden="true" />
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <ContactForm
          status={formStatus}
          onSubmit={handleContactSubmit}
          aria-busy={
            formStatus === "loading"
          }
        />

        <Footer />
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() =>
          setSelectedProject(null)
        }
      />

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={handleBackToTop}
          aria-label="العودة إلى أعلى الصفحة"
        >
          <ArrowUpLeft aria-hidden="true" />
        </button>
      )}

      <a
        className="floating-whatsapp"
        href="https://wa.me/201096295395"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle
          aria-hidden="true"
        />

        <span>
          تواصل واتساب
        </span>
      </a>
    </main>
  );
}