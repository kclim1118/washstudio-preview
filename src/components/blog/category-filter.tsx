"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
};

const chip: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

function chipClass(active: boolean): string {
  return [
    "inline-flex rounded-full px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan",
    active
      ? "bg-navy text-white"
      : "bg-mist text-muted hover:bg-cyan-pale hover:text-cyan-deep",
  ].join(" ");
}

export function CategoryFilter({
  categories,
  active,
}: {
  categories: { label: string; slug: string }[];
  active?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.nav
      aria-label="Filter articles by category"
      className="flex flex-wrap gap-2"
      initial={reduce ? false : "hidden"}
      animate="show"
      variants={list}
    >
      <motion.div variants={reduce ? undefined : chip}>
        <Link href="/blog" aria-current={!active ? "page" : undefined} className={chipClass(!active)}>
          All
        </Link>
      </motion.div>
      {categories.map((category) => (
        <motion.div key={category.slug} variants={reduce ? undefined : chip}>
          <Link
            href={`/blog?category=${category.slug}`}
            aria-current={active === category.slug ? "page" : undefined}
            className={chipClass(active === category.slug)}
          >
            {category.label}
          </Link>
        </motion.div>
      ))}
    </motion.nav>
  );
}
