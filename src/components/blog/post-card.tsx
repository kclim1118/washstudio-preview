import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  categoryLabel,
  formatArticleDate,
  readingTime,
  type Article,
} from "@/lib/insights";

export function PostCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <Link href={`/insights/${article.slug}`} className="group flex h-full min-w-0 flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-mist">
        {article.coverImage ? (
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-cyan-pale">
            <span className="font-display text-2xl font-medium tracking-[-0.04em] text-cyan-deep/35">
              Wash Studio
            </span>
          </div>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-deep/85 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white">
          {categoryLabel(article.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[13px] text-faint">
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
          <span aria-hidden="true" className="px-1.5">·</span>
          <span>{readingTime(article)} min read</span>
        </p>

        <h3 className="font-display mt-3 line-clamp-2 min-h-[2.3em] text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-[1.12] tracking-[-0.03em] text-navy transition-colors group-hover:text-cyan-deep">
          {article.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-[16px] leading-[1.55] text-muted">{article.excerpt}</p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-cyan-deep">
          Read article
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
