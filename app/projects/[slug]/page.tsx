import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getProjects().map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "作品不存在"
    };
  }

  return {
    title: `${project.title} | Personal Portfolio`,
    description: project.summary
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <article className="project-detail">
        <header className="project-hero">
          <div>
            <Link href="/projects/" className="text-link">
              返回作品
            </Link>
            <p className="eyebrow">
              {project.category} · {project.year}
            </p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            {project.externalUrl ? (
              <a href={project.externalUrl} target="_blank" rel="noreferrer" className="button button-primary">
                查看外部链接
              </a>
            ) : null}
          </div>
          <img src={project.coverImage} alt={`${project.title} 封面`} />
        </header>

        <section className="project-body">
          <div className="project-meta">
            <span>客户 / 主题</span>
            <strong>{project.client || "个人项目"}</strong>
            <span>服务内容</span>
            <strong>{project.services.join(" / ")}</strong>
          </div>
          <div className="body-copy">
            {project.description.split("\n").map((paragraph) =>
              paragraph.trim() ? <p key={paragraph}>{paragraph}</p> : null
            )}
          </div>
        </section>

        {project.gallery.length > 0 ? (
          <section className="gallery-grid" aria-label={`${project.title} 项目图片`}>
            {project.gallery.map((image, index) => (
              <img src={image} alt={`${project.title} 详情图 ${index + 1}`} key={image} />
            ))}
          </section>
        ) : null}
      </article>
    </main>
  );
}
