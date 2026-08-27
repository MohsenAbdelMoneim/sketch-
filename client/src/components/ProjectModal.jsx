import {
  ArrowUpRight,
  Check,
  Code,
  ExternalLink,
  Layers,
  Target,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

const CV_URL = "https://mohsenabdelmoneim.github.io/cv/";

const FLOW_STEPS = [
  { number: "01", label: "فهم المشكلة", icon: Target },
  { number: "02", label: "بناء النظام", icon: Layers },
  { number: "03", label: "قياس الأثر", icon: Check },
];

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusedElementRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusedElementRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handleTabKey = (event) => {
      if (event.key !== "Tab" || !modalRef.current) return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("keydown", handleTabKey);

    return () => {
      window.clearTimeout(focusTimer);

      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("keydown", handleTabKey);

      document.body.style.overflow = previousOverflow;

      if (
        previousFocusedElementRef.current &&
        typeof previousFocusedElementRef.current.focus === "function"
      ) {
        previousFocusedElementRef.current.focus();
      }
    };
  }, [project, onClose]);

  const handleBackdropClick = useCallback(
    (event) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  if (!project) return null;

  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={handleBackdropClick}
    >
      <section
        ref={modalRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="إغلاق النافذة"
        >
          <X size={24} aria-hidden="true" />
          <span className="modal-close-label">إغلاق</span>
        </button>

        <div className="modal-kicker">
          <span>
            CASE FILE / {project.number ?? "01"}
          </span>

          {project.tag && (
            <span className="modal-tag">
              {project.tag}
            </span>
          )}
        </div>

        <div className="modal-image-wrapper">
          <img
            src={project.image}
            alt={project.title || "صورة المشروع"}
            className="modal-image"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="modal-copy">
          <h2 id="project-modal-title">
            {project.title}
          </h2>

          {project.copy && (
            <p
              id="project-modal-description"
              className="modal-description"
            >
              {project.copy}
            </p>
          )}

          <div className="modal-flow">
            {FLOW_STEPS.map(
              ({ number, label, icon: Icon }) => (
                <span
                  key={number}
                  className="modal-flow-step"
                >
                  <span className="modal-flow-number">
                    {number}
                  </span>

                  <Icon
                    size={16}
                    aria-hidden="true"
                  />

                  {label}
                </span>
              )
            )}
          </div>

          {technologies.length > 0 && (
            <div className="technology-section">
              <span className="technology-label">
                <Code
                  size={16}
                  aria-hidden="true"
                />
                TECH STACK / الأدوات المستخدمة
              </span>

              <div className="technology-list">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="technology-item"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-actions">
            {project.url && (
              <a
                className="primary-cta"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`زيارة موقع ${project.title} في صفحة جديدة`}
              >
                <span>زيارة الموقع</span>

                <ExternalLink
                  size={18}
                  aria-hidden="true"
                />
              </a>
            )}

            <a
              className="modal-profile-link"
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فتح البروفايل الكامل في صفحة جديدة"
            >
              <span>البروفايل الكامل</span>

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}