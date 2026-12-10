import type { MarkdownNode, OxContentOptions } from "@ox-content/vite-plugin";
import { contentDir, postExtensions } from "./posts";

function renderLinkCards(node: MarkdownNode): MarkdownNode {
  if (node.type === "link" && typeof node.url === "string" && /^https?:\/\//i.test(node.url)) {
    const [label] = node.children ?? [];
    if (node.children?.length === 1 && label.type === "text" && label.value === node.url) {
      const url = node.url.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      return { type: "html", value: `<OgCard url="${url}" />` };
    }
  }

  if (node.children) node.children = node.children.map(renderLinkCards);
  return node;
}

export const markdownOptions = {
  srcDir: contentDir,
  extensions: postExtensions,
  docs: false,
  search: false,
  containers: true,
  highlight: true,
  embeds: { openGraph: { timeout: 2500 } },
  transformers: [{ name: "blog-link-cards", transform: renderLinkCards }],
} satisfies OxContentOptions;
