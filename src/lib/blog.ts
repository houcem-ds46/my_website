import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  cover?: string;
  coverAlt?: string;
  /** Where the article was first published (e.g. LinkedIn) */
  originalUrl?: string;
  /**
   * Name shown in "Publié initialement sur …" (LinkedIn when only originalUrl
   * is set). Without originalUrl it is shown as plain text, e.g. for a dead site.
   */
  originalSource?: string;
  readingTime: number;
};

export type Heading = {
  id: string;
  /** e.g. "Danger 01" when the heading starts with "Danger 1 :" */
  kicker?: string;
  title: string;
  subtitle?: string;
};

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Splits an h2 text such as "Danger 1 : Titre — sous-titre" into
 * kicker ("Danger 01"), title and subtitle. Plain headings are left as-is.
 */
export function parseHeading(text: string): Heading {
  const dash = text.indexOf(" — ");
  const main = dash === -1 ? text : text.slice(0, dash);
  let subtitle = dash === -1 ? undefined : text.slice(dash + 3).trim();
  if (subtitle) subtitle = subtitle.charAt(0).toUpperCase() + subtitle.slice(1);

  const m = main.match(/^(.+?)\s+(\d+)\s*:\s*(.+)$/);
  if (m) {
    return {
      id: slugify(`${m[1]}-${m[2]}`),
      kicker: `${m[1]} ${m[2].padStart(2, "0")}`,
      title: m[3].trim(),
      subtitle,
    };
  }
  return { id: slugify(main), title: main.trim(), subtitle };
}

function readingTime(content: string) {
  // Ignore MDX element lines (<Figure … />) so alt text doesn't inflate the count
  const prose = content
    .split(/\r?\n/)
    .filter((line) => !line.trimStart().startsWith("<"))
    .join(" ");
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): PostMeta {
  return {
    slug,
    title: String(data.title),
    description: String(data.description ?? ""),
    date: new Date(data.date as string | Date).toISOString().slice(0, 10),
    cover: data.cover as string | undefined,
    coverAlt: data.coverAlt as string | undefined,
    originalUrl: data.originalUrl as string | undefined,
    originalSource: data.originalSource as string | undefined,
    readingTime: readingTime(content),
  };
}

export function getPostSlugs() {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPost(slug: string) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const toc = content
    .split(/\r?\n/)
    .filter((line) => line.startsWith("## "))
    .map((line) => parseHeading(line.slice(3).trim()));
  return { meta: toMeta(slug, data, content), content, toc };
}

export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => getPost(slug).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
