import ProjectCard from "./ProjectCard";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function ProjectsSection({
  projects = [],
  filteredProjects = [],
  filters = [],
  activeFilter,
  onFilterChange,
  onOpenProject,
}) {
  const [isVisible, setIsVisible] = useState(false);

  const totalProjects = projects.length;

  const projectCounts = useMemo(() => {
    return filters.reduce((counts, filter) => {
      counts[filter.id] =
        filter.id === "all"
          ? totalProjects
          : projects.filter(
              (project) => project.category === filter.id
            ).length;

      return counts;
    }, {});
  }, [filters, projects, totalProjects]);

  useEffect(() => {
    const section = document.getElementById("work");

    if (!section) return undefined;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleFilterChange = useCallback(
    (filterId) => {
      if (typeof onFilterChange === "function") {
        onFilterChange(filterId);
      }
    },
    [onFilterChange]
  );

  const handleOpenProject = useCallback(
    (project) => {
      if (typeof onOpenProject === "function") {
        onOpenProject(project);
      }
    },
    [onOpenProject]
  );

  return (
    <section
      id="work"
      className="work-section section-pad reveal-on-scroll"
      aria-labelledby="projects-title"
    >
      <div className="section-heading reveal-child">
        <div>
          <p className="eyebrow">
            <span>03 / 04</span>
            سجل الحالات
          </p>

          <h2 id="projects-title">
            مشاريع <em>واقعية.</em>
          </h2>
        </div>

        <p>
          كل مشروع هنا محاولة للإجابة عن سؤال واحد:
          <br />
          <strong>كيف نجعل التجربة أسهل وأوضح؟</strong>
        </p>
      </div>

      {filters.length > 0 && (
        <div
          className="filter-bar reveal-child"
          role="group"
          aria-label="تصفية المشاريع"
        >
          {filters.map((filter) => {
            const count = projectCounts[filter.id] ?? 0;
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                className={`filter-button ${
                  isActive ? "active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() =>
                  handleFilterChange(filter.id)
                }
              >
                <span>{filter.label}</span>
                <span
                  className="filter-count"
                  aria-label={`${count} مشروع`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div
          className="project-grid-empty"
          role="status"
          aria-live="polite"
        >
          <div className="empty-state">
            <span
              className="empty-state-icon"
              aria-hidden="true"
            >
              🔍
            </span>

            <h3>لا توجد مشاريع</h3>

            <p>
              لم يتم العثور على مشاريع في هذا التصنيف
            </p>

            {activeFilter !== "all" && (
              <button
                type="button"
                className="filter-button active"
                onClick={() =>
                  handleFilterChange("all")
                }
              >
                عرض جميع المشاريع
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className={`project-grid reveal-stagger-group ${
            isVisible ? "is-visible" : ""
          }`}
          aria-live="polite"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={
                project.id ??
                project.number ??
                `${project.title}-${index}`
              }
              project={project}
              onOpen={handleOpenProject}
            />
          ))}
        </div>
      )}

      {filteredProjects.length > 0 && (
        <div
          className="project-grid-meta"
          aria-live="polite"
        >
          <span className="project-grid-count">
            عرض {filteredProjects.length} من{" "}
            {totalProjects} مشروع
          </span>
        </div>
      )}
    </section>
  );
}