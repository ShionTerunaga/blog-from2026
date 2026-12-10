import { parseFrontmatter } from "@ox-content/napi";
import { glob, readFile } from "node:fs/promises";
import { ValidationError } from "ts-utility-kit/error";
import * as v from "valibot";

export const contentDir = "src/content";
export const postExtensions = [".md", ".mdx", ".markdown"];

const siteUrlSchema = v.pipe(
  v.optional(v.string(), "https://blog-from2026.pages.dev/"),
  v.check((value) => URL.canParse(value), "SITE_URL must be an absolute URL"),
  v.transform((value) => new URL(value)),
);

export const siteUrl = v.parse(siteUrlSchema, process.env.SITE_URL);

const postDateSchema = v.pipe(
  v.string(),
  v.check((value) => !Number.isNaN(postDate(value).valueOf()), "Expected a valid date"),
);

const postFrontmatterSchema = v.object({
  title: v.string(),
  description: v.string(),
  pubDate: postDateSchema,
  updatedDate: v.optional(postDateSchema),
  heroImage: v.optional(v.string()),
});

export type PostFrontmatter = v.InferOutput<typeof postFrontmatterSchema>;

export type PostCard = {
  title: string;
  url: string;
  frontmatter: PostFrontmatter;
};

export function postDate(value: string) {
  return new Date(/[T:]|UTC|GMT/.test(value) ? value : `${value} UTC`);
}

export async function readPosts() {
  const files = await Array.fromAsync(glob("blog/**/*.{md,mdx,markdown}", { cwd: contentDir }));
  const posts = await Promise.all(files.map(async (file) => {
    const filename = `${contentDir}/${file}`;
    const { frontmatter } = parseFrontmatter(await readFile(filename, "utf8"));
    const result = v.safeParse(postFrontmatterSchema, frontmatter);
    if (!result.success) {
      const issues = result.issues.map((issue) => ({
        path: v.getDotPath(issue) ?? undefined,
        message: issue.message,
      }));
      const fields = issues.map(({ path, message }) => path ? `${path}: ${message}` : message);
      throw new ValidationError({
        message: `Invalid blog frontmatter in ${filename} (${fields.join(", ")})`,
        issues,
      });
    }
    const slug = file.slice("blog/".length, file.lastIndexOf(".")).split("/").map(encodeURIComponent).join("/");
    return { filename, path: `/blog/${slug}/`, data: result.output };
  }));
  return posts.sort((a, b) => postDate(b.data.pubDate).valueOf() - postDate(a.data.pubDate).valueOf());
}

export function ogPath(path: string) {
  const slug = path.slice("/blog/".length).replace(/\/$/, "");
  return `/og/${slug || "index"}.png`;
}
