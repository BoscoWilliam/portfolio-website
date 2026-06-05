import Link from "next/link";
import { ProjectGrid } from "@/components/project-grid";
import { getFeaturedProjects, getProfile, getProjects } from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects();
  const latestProjects = getProjects().slice(0, 3);
  const projectsToShow = featuredProjects.length > 0 ? featuredProjects : latestProjects;

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.headline}</h1>
          <p className="hero-summary">{profile.shortBio}</p>
          <div className="hero-actions">
            <Link href="/projects/" className="button button-primary">
              查看作品
            </Link>
            <Link href="/contact/" className="button button-secondary">
              联系我
            </Link>
          </div>
        </div>
        <div className="hero-media">
          <img src={profile.heroImage} alt={`${profile.name} 作品集封面`} />
        </div>
      </section>

      <section className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>精选作品</h2>
          <Link href="/projects/">全部作品</Link>
        </div>
        <ProjectGrid projects={projectsToShow} />
      </section>

      <section className="split-band">
        <div>
          <p className="eyebrow">About</p>
          <h2>{profile.aboutTitle}</h2>
        </div>
        <div>
          <p>{profile.aboutIntro}</p>
          <Link href="/about/" className="text-link">
            了解更多
          </Link>
        </div>
      </section>
    </main>
  );
}
