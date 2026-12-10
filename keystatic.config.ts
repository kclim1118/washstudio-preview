import { collection, config, fields } from "@keystatic/core";
import taxonomy from "./config/taxonomy.json";

/** Keystatic edits data/articles/*.json directly. Field names mirror src/lib/insights.ts
 * so saving a document never drops data. The storage flag must be NEXT_PUBLIC_: this
 * config is imported by the client-side admin UI, and Vercel only injects NEXT_PUBLIC_*
 * variables into browser bundles. Without it the UI would think it is in local mode
 * while the API route uses GitHub. */

const storage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
    ? ({ kind: "github", repo: "bruhyannn/washstudio" } as const)
    : ({ kind: "local" } as const);

export default config({
  storage,
  collections: {
    articles: collection({
      label: "Articles",
      slugField: "slug",
      path: "data/articles/*",
      format: "json",
      previewUrl: "/insights/{slug}",
      // Ordered to follow the editor's workflow: name it, give it a cover,
      // describe it, classify it, upload inline images, then write the body
      // referencing them as [[img:1]], [[img:2]], … The slug comes last because
      // it determines the file name and should not be changed after publishing.
      schema: {
        title: fields.text({
          label: "Title",
          validation: { isRequired: true, length: { max: 100 } },
        }),
        coverImage: fields.image({
          label: "Cover image (upload — shown on the blog card and article hero)",
          directory: "public/images/insights",
          publicPath: "/images/insights/",
        }),
        excerpt: fields.text({
          label: "Excerpt (listing + meta description)",
          multiline: true,
        }),
        category: fields.select({
          label: "Category",
          options: taxonomy.categories.map((item) => ({ label: item.label, value: item.slug })),
          defaultValue: taxonomy.categories[0].slug,
        }),
        tags: fields.array(
          fields.select({
            label: "Tag",
            options: taxonomy.tags.map((item) => ({ label: item.label, value: item.slug })),
            defaultValue: taxonomy.tags[0].slug,
          }),
          { label: "Tags (pick up to 5)" }
        ),
        bodyImages: fields.array(
          fields.object(
            {
              image: fields.image({
                label: "Image",
                directory: "public/images/insights",
                publicPath: "/images/insights/",
              }),
              alt: fields.text({
                label: "Alt text (describe the image for screen readers)",
                validation: { isRequired: true },
              }),
              caption: fields.text({ label: "Caption (optional)" }),
            },
            { label: "Inline image" }
          ),
          { label: "Inline images — upload first, then reference them in the body as [[img:1]], [[img:2]], …" }
        ),
        body_md: fields.text({
          label: "Body (markdown: ## headings, - lists, **bold**). Put [[img:1]], [[img:2]], … on their own line to place that image at that point.",
          multiline: true,
        }),
        author: fields.text({ label: "Author", defaultValue: "Wash Studio" }),
        publishedAt: fields.text({ label: "Published at (YYYY-MM-DD)" }),
        updatedAt: fields.text({ label: "Date modified (YYYY-MM-DD or empty)" }),
        slug: fields.slug({
          name: {
            label: "URL slug — lowercase + hyphens, don't change after publishing",
            validation: {
              isRequired: true,
              pattern: { regex: /^[a-z0-9-]+$/, message: "lowercase letters, numbers and hyphens only" },
            },
          },
        }),
      },
    }),
  },
});
