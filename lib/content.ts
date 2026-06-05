import fs from "node:fs";
import path from "node:path";

export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  role: string;
  headline: string;
  shortBio: string;
  heroImage: string;
  aboutTitle: string;
  aboutIntro: string;
  aboutImage: string;
  longBio: string;
  contactTitle: string;
  contactIntro: string;
  email: string;
  location: string;
  footerText: string;
  socialLinks: SocialLink[];
};

export type Project = {
  title: string;
  slug: string;
  year: string;
  category: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  description: string;
  featured: boolean;
  externalUrl?: string;
  client?: string;
  services: string[];
  tags: string[];
};

const contentRoot = path.join(process.cwd(), "content");

function readJsonFile<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

function normalizeProject(project: Project, fallbackSlug: string): Project {
  return {
    ...project,
    slug: project.slug || fallbackSlug,
    gallery: project.gallery || [],
    services: project.services || [],
    tags: project.tags || [],
    featured: Boolean(project.featured)
  };
}

export function getProfile(): Profile {
  return readJsonFile<Profile>(path.join(contentRoot, "profile.json"));
}

export function getProjects(): Project[] {
  const projectsDir = path.join(contentRoot, "projects");

  if (!fs.existsSync(projectsDir)) {
    return [];
  }

  return fs
    .readdirSync(projectsDir)
    .filter((fileName) => fileName.endsWith(".json"))
    .map((fileName) => {
      const fileSlug = fileName.replace(/\.json$/, "");
      return normalizeProject(readJsonFile<Project>(path.join(projectsDir, fileName)), fileSlug);
    })
    .sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title, "zh-CN"));
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getCategories(): string[] {
  return Array.from(new Set(getProjects().map((project) => project.category).filter(Boolean)));
}
