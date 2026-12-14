import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const projectsDir = path.join(process.cwd(), "content/projects");

export type ProjectDiscipline = "software" | "hardware";

export interface SystemSpecItem {
  label: string;
  value: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export type ThumbnailVariant = "phones" | "browser" | "terminal" | "chatbot";

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  discipline?: ProjectDiscipline;
  featured: boolean;
  hideFromListing?: boolean;
  thumbnailVariant?: ThumbnailVariant;
  metrics?: ProjectMetric[];
  githubUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  date: string;
  status?: string;
  role?: string;
  badge?: string;
  contributions?: string[];
  systemSpecs?: SystemSpecItem[];
  currentFocus?: string;
  availableImages?: Record<string, boolean>;
}

const SCREENSHOT_FILES: Record<ThumbnailVariant, string[]> = {
  phones: [
    "/images/projects/roadrescue-home.png",
    "/images/projects/roadrescue-tracking.png",
    "/images/projects/roadrescue-payment.png",
  ],
  browser: ["/images/projects/mayo-cover.png"],
  terminal: ["/images/projects/maillaunch-cli.png"],
  chatbot: ["/images/projects/chatbot-widget.png"],
};

function getAvailableImages(variant?: ThumbnailVariant): Record<string, boolean> | undefined {
  if (!variant) return undefined;
  const result: Record<string, boolean> = {};
  for (const relPath of SCREENSHOT_FILES[variant]) {
    const fullPath = path.join(process.cwd(), "public", relPath.replace(/^\//, ""));
    result[relPath] = fs.existsSync(fullPath);
  }
  return result;
}

export interface ProjectWithContent extends ProjectFrontmatter {
  content: string;
}

// Validates coverImage is a safe local path only
function isValidCoverImage(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.startsWith("/images/") &&
    !value.includes("..")
  );
}

// Get all project files
export function getAllProjectSlugs(): string[] {
  const files = fs.readdirSync(projectsDir);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(".mdx", ""));
}

// Get project metadata and content
export function getProjectBySlug(slug: string): ProjectWithContent | null {
  try {
    const filePath = path.join(projectsDir, `${slug}.mdx`);
    const fileContent = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(fileContent);

    const raw = data as Omit<ProjectFrontmatter, "slug">;

    return {
      slug,
      ...raw,
      discipline: raw.discipline === "hardware" ? "hardware" : "software",
      availableImages: getAvailableImages(raw.thumbnailVariant),
      // Override coverImage with validated value only
      coverImage: isValidCoverImage(raw.coverImage)
        ? raw.coverImage
        : undefined,
      content,
    };
  } catch {
    return null;
  }
}

// Get all projects
export function getAllProjects(): ProjectWithContent[] {
  const slugs = getAllProjectSlugs();
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is ProjectWithContent => project !== null);
}