import { ProjectGrid } from "@/components/project-grid";
import { getCategories, getProjects } from "@/lib/content";

export const metadata = {
  title: "作品 | Personal Portfolio"
};

export default function ProjectsPage() {
  const projects = getProjects();
  const categories = getCategories();

  return (
    <main>
      <section className="page-hero compact">
        <p className="eyebrow">Projects</p>
        <h1>作品项目</h1>
        <p>这里展示可通过后台随时更新的项目封面、图文介绍、分类和外部链接。</p>
      </section>

      <section className="content-band">
        {categories.length > 0 ? (
          <div className="filter-row" aria-label="作品分类">
            {categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
        ) : null}
        <ProjectGrid projects={projects} />
      </section>
    </main>
  );
}
