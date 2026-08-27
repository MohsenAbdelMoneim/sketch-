import { ArrowUpRight, ExternalLink, Eye } from "lucide-react";
import { useCallback, useState } from "react";

export default function ProjectCard({ project, onOpen }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
    setImageError(false);
  }, []);

  const handleImageError = useCallback(() => {
    setImageLoaded(false);
    setImageError(true);
  }, []);

  const handleOpen = useCallback(() => {
    onOpen?.(project);
  }, [onOpen, project]);

  if (!project) return null;

  const projectNumber = String(project.number ?? "01");
  const revealDelay = `${Math.max(
    0,
    Number.parseInt(projectNumber, 10) || 1
  ) * 80}ms`;

  return (
    <article
      className="project-card reveal-stagger-item"
      style={{ "--reveal-delay": revealDelay }}
    >
      <div className="project-image">
        {!imageLoaded && (
          <div
            className={`project-image-placeholder ${
              imageError ? "has-error" : ""
            }`}
            aria-hidden="true"
          >
            <div className="project-image-skeleton" />
          </div>
        )}

        <img
          src={project.image}
          alt={project.title || "صورة المشروع"}
          className={
            imageLoaded
              ? "project-image-loaded"
              : "project-image-loading"
          }
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
          decoding="async"
        />

        <span className="project-number" aria-hidden="true">
          {projectNumber}
        </span>

        {project.tag && (
          <span className="project-tag">
            {project.tag}
          </span>
        )}

        <button
          type="button"
          className="project-hover-overlay"
          onClick={handleOpen}
          aria-label={`فتح دراسة حالة مشروع ${project.title}`}
        >
          <span className="project-hover-label">
            <Eye size={18} aria-hidden="true" />
            <span>فتح دراسة الحالة</span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </span>
        </button>
      </div>

      <div className="project-meta">
        <div className="project-meta-content">
          <h3 className="project-title">
            {project.title}
          </h3>

          {project.copy && (
            <p className="project-description">
              {project.copy}
            </p>
          )}

          {Array.isArray(project.technologies) &&
            project.technologies.length > 0 && (
              <div
                className="project-technologies"
                aria-label="تقنيات المشروع"
              >
                {project.technologies.map((tech) => (
                  <span
                    key={`${projectNumber}-${tech}`}
                    className="project-tech-tag"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

          <span className="case-note">
            المشكلة → النظام → النتيجة
          </span>
        </div>

        <div className="project-actions">
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`عرض تفاصيل مشروع ${project.title}`}
            className="project-details-btn"
          >
            <ExternalLink
              size={18}
              aria-hidden="true"
            />
            <span className="project-details-label">
              التفاصيل
            </span>
          </button>

          {project.url && (
            <a
              className="project-live-link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`زيارة موقع ${project.title} في صفحة جديدة`}
            >
              <span>زيارة الموقع</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}