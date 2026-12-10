/** Minimal, safe markdown renderer for CMS article bodies.
 * Supports paragraphs, ## / ### headings, - lists, **bold**, `code`, links
 * and [[img:N]] figures whose images go through Next's image optimizer. */

import { getImageProps } from "next/image";

// The body column is max-w-[72ch] (~720px) on desktop, full width on mobile.
const INLINE_IMAGE_SIZES = "(min-width: 1024px) 720px, 100vw";

export interface TocItem {
  id: string;
  label: string;
}

export interface ArticleImage {
  image?: string | null;
  alt?: string | null;
  caption?: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
}

function headingId(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "section"
  );
}

/** Let Next generate the optimizer URL/srcset from the app's image config.
 * `fill` avoids needing intrinsic dimensions, which Keystatic doesn't store.
 * Only URL/accessibility attributes are emitted — the fill styling is ours. */
function optimizedImageAttributes(src: string, alt: string): string {
  const { props } = getImageProps({ src, alt, fill: true, sizes: INLINE_IMAGE_SIZES });
  const attributes: [string, unknown][] = [
    ["src", props.src],
    ["srcset", props.srcSet],
    ["sizes", props.sizes],
    ["alt", alt],
    ["loading", props.loading],
    ["decoding", props.decoding],
  ];
  return attributes
    .filter(([, value]) => value != null && value !== "")
    .map(([name, value]) => `${name}="${escapeHtml(String(value))}"`)
    .join(" ");
}

export function renderMarkdown(
  markdown: string,
  images: ArticleImage[] | null = []
): { html: string; toc: TocItem[] } {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const toc: TocItem[] = [];
  const usedIds = new Set<string>();
  let html = "";
  let list: string[] | null = null;

  const closeList = () => {
    if (list) {
      html += `<ul>${list.join("")}</ul>`;
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      closeList();
      continue;
    }
    // Inline images are placed on their own line as [[img:1]], [[img:2]], …
    // (1-based, in the order of the article's bodyImages array). Unknown or
    // empty markers render nothing instead of breaking the article.
    const marker = /^\[\[img:(\d+)\]\]$/.exec(line);
    if (marker) {
      closeList();
      const image = images?.[Number(marker[1]) - 1];
      if (image?.image) {
        html += `<figure><img ${optimizedImageAttributes(image.image, image.alt ?? "")} />`;
        if (image.caption) html += `<figcaption>${escapeHtml(image.caption)}</figcaption>`;
        html += "</figure>";
      }
      continue;
    }
    if (/^###\s/.test(line)) {
      closeList();
      html += `<h3>${inline(line.slice(4))}</h3>`;
      continue;
    }
    if (/^##\s/.test(line)) {
      closeList();
      const label = line.slice(3);
      const base = headingId(label);
      let id = base;
      let n = 2;
      while (usedIds.has(id)) id = `${base}-${n++}`;
      usedIds.add(id);
      toc.push({ id, label });
      // scroll-mt-28 keeps the heading clear of the fixed header when Lenis
      // (or the browser) scrolls to an anchor.
      html += `<h2 id="${id}" class="scroll-mt-28">${inline(label)}</h2>`;
      continue;
    }
    if (/^[-*]\s/.test(line)) {
      list ??= [];
      list.push(`<li>${inline(line.slice(2))}</li>`);
      continue;
    }
    closeList();
    html += `<p>${inline(line)}</p>`;
  }
  closeList();
  return { html, toc };
}
