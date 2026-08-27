import { useCallback, useEffect, useRef } from "react";

export function SiteHeader({
  children,
  className = "",
  ...props
}) {
  return (
    <header
      className={`topbar ${className}`.trim()}
      {...props}
    >
      {children}
    </header>
  );
}

export function HeroSection({
  children,
  className = "",
  ...props
}) {
  return (
    <section
      id="top"
      className={`hero-section ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  );
}

export function ProjectsSection({
  children,
  className = "",
  ...props
}) {
  return (
    <section
      id="work"
      className={`work-section section-pad ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  );
}

export function ProjectModal({
  children,
  onDismiss,
  isOpen = true,
  className = "",
  ...props
}) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onDismiss?.();
      }
    };

    const handleTab = (event) => {
      if (event.key !== "Tab" || !modalRef.current) {
        return;
      }

      const focusableElements =
        modalRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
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
    document.addEventListener("keydown", handleTab);

    const focusTimer = window.setTimeout(() => {
      const firstFocusable =
        modalRef.current?.querySelector(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

      firstFocusable?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);

      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("keydown", handleTab);

      document.body.style.overflow = previousOverflow;

      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onDismiss]);

  const handleBackdropClick = useCallback(
    (event) => {
      if (
        isOpen &&
        event.target === event.currentTarget
      ) {
        onDismiss?.();
      }
    },
    [isOpen, onDismiss]
  );

  if (!isOpen) return null;

  return (
    <div
      className={`modal-backdrop ${className}`.trim()}
      role="presentation"
      onMouseDown={handleBackdropClick}
      {...props}
    >
      <div
        ref={modalRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-label="تفاصيل المشروع"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function SiteFooter({
  children,
  className = "",
  ...props
}) {
  return (
    <footer
      className={`site-footer ${className}`.trim()}
      {...props}
    >
      {children}
    </footer>
  );
}

export function withRevealAnimation(WrappedComponent) {
  function WithRevealAnimation({
    className = "",
    ...props
  }) {
    const sectionRef = useRef(null);

    useEffect(() => {
      const element = sectionRef.current;

      if (!element) return undefined;

      if (!("IntersectionObserver" in window)) {
        element.classList.add("is-visible");
        return undefined;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -50px 0px",
        }
      );

      observer.observe(element);

      return () => observer.disconnect();
    }, []);

    return (
      <div
        ref={sectionRef}
        className={`reveal-on-scroll ${className}`.trim()}
      >
        <WrappedComponent {...props} />
      </div>
    );
  }

  WithRevealAnimation.displayName = `WithRevealAnimation(${
    WrappedComponent.displayName ||
    WrappedComponent.name ||
    "Component"
  })`;

  return WithRevealAnimation;
}