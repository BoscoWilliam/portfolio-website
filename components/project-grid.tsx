import Link from "next/link";
import type { Project } from "@/lib/content";

type ProjectGridProps = {
  projects: Project[];
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  if (projects.length === 0) {
    return <p>还没有发布作品。进入后台新增第一个项目后，这里会自动显示。</p>;
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <Link href={`/projects/${project.slug}/`} className="project-card" key={project.slug}>
          <img src={project.coverImage} alt={`${project.title} 封面`} />
          <div className="project-card-body">
            <p className="project-card-meta">
              {project.category} · {project.year}
            </p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            {project.tags.length > 0 ? (
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            ) : null}
          </div>
        </Link>
      ))}
    </div>
  );
}
