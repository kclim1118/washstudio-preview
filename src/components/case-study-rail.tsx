"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type NavItem = { n: string; label: string; href: string };

export default function CaseStudyRail({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0].href);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.35;
        let current = items[0].href;
        for (const item of items) {
          const el = document.getElementById(item.href.slice(1));
          if (el && el.getBoundingClientRect().top <= marker) current = item.href;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: Element, opts: { offset?: number; duration: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", href);
  };

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28">
        <motion.div
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="relative rounded-[22px] bg-[#f4f6f8]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[22px]">
            <Image
              src="/case-studies/light-industrial.jpg"
              alt="Wash Studio light industrial laundromat"
              fill
              priority
              sizes="380px"
              className="object-cover"
            />
          </div>
          <nav aria-label="Case study sections" className="px-8 pb-8 pt-8">
            <ul className="space-y-9">
              {items.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.n}>
                    <a href={item.href} onClick={(e) => scrollToSection(e, item.href)} className="group block" aria-current={isActive ? "location" : undefined}>
                      <span className={`font-mono text-[12px] transition-colors duration-500 ease-out ${isActive ? "text-cyan-deep" : "text-faint"}`}>
                        {item.n}
                      </span>
                      <span className={`mt-1.5 block text-[17px] font-medium transition-colors duration-500 ease-out ${isActive ? "text-cyan-deep" : "text-navy group-hover:text-cyan-deep"}`}>
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </motion.div>
      </div>
    </aside>
  );
}
