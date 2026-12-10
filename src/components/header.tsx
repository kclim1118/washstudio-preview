"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { Logo } from "./logo";
import { RollingText } from "./rolling-text";

const links: {
  label: string;
  href: string;
  children?: { label: string; href: string; desc: string; img: string }[];
}[] = [
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "About Wash Studio",
        href: "/about",
        desc: "The company, the brands and the support behind every outlet.",
        img: "/hero.jpg",
      },
      {
        label: "Meet the Principal Consultant",
        href: "/principal-consultant",
        desc: "Meet Deric Tan and the thinking behind the advice.",
        img: "/deric-tan-profileimage.png",
      },
    ],
  },
  {
    label: "Services",
    href: "#",
    children: [
      {
        label: "Site & market feasibility",
        href: "/services/site-market-feasibility",
        desc: "Study the catchment, competition and site before committing.",
        img: "/case-studies/sibu.jpg",
      },
      {
        label: "Investment & financial planning",
        href: "/services/investment-financial-planning",
        desc: "Connect setup cost, operating expenses and demand scenarios.",
        img: "/equipment/commercial-washers.jpg",
      },
      {
        label: "Positioning & customer experience",
        href: "/services/positioning-customer-experience",
        desc: "Give local customers a reason to choose and return.",
        img: "/case-studies/residential-catchment.jpg",
      },
      {
        label: "Implementation & support",
        href: "/services/implementation-support",
        desc: "Take the plan through installation, opening and after-sales.",
        img: "/equipment/technical-delivery.jpg",
      },
    ],
  },
  { label: "ROI Calculator", href: "/calculator" },
  {
    label: "Investment",
    href: "#",
    children: [
      {
        label: "Independent Setup Advisory",
        href: "/independent-setup",
        desc: "Build an independent laundromat around your business case.",
        img: "/case-studies/light-industrial.jpg",
      },
      {
        label: "Wash Studio franchise opportunity",
        href: "/franchise-opportunity",
        desc: "Explore the branded outlet path and its scope.",
        img: "/case-studies/sibu.jpg",
      },
    ],
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Blog", href: "/blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const [panelX, setPanelX] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const reduce = useReducedMotion();
  const pathname = usePathname();
  // Homepage and inner pages share one behaviour: transparent at top, floated on scroll.
  const [scrolled, setScrolled] = useState(false);
  // Pages with a white/light hero need dark nav text before the scroll pill engages.
  const lightTop = !scrolled && (pathname.startsWith("/case-studies/") || pathname.startsWith("/blog"));
  const navText = lightTop
    ? "text-navy/75 hover:text-navy"
    : "text-white/75 hover:text-white";
  const active = links.find((l) => l.label === drop && l.children);
  const items = active?.children ?? [];
  const preview = items.find((c) => c.label === hovered) ?? items[0];

  useLayoutEffect(() => {
    if (!drop) return;
    const el = itemRefs.current[drop];
    const nav = navRef.current;
    if (!el || !nav) return;
    const n = nav.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const left = r.left - n.left;
    const maxX = window.innerWidth - 576 - n.left;
    setPanelX(Math.min(Math.max(left, 0), Math.max(maxX, 0)));
  }, [drop ]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrop(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const scrolledRef = useRef(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setDrop(null);
  }

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      // Hysteresis: engage later, release earlier — avoids flicker near the top
      // and makes the return trip start from a settled state.
      const next = scrolledRef.current ? y > 12 : y > 40;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
        if (next) setOpen(false);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center bg-transparent px-4">
        <motion.header
          initial={false}
          animate={{
            marginTop: scrolled ? 12 : 0,
            maxWidth: scrolled ? 1120 : 1232,
            height: scrolled ? 60 : 68,
            borderRadius: scrolled ? 16 : 0,
            backgroundColor: scrolled ? "rgba(0, 0, 0, 0.85)" : "rgba(255, 255, 255, 0)",
            backdropFilter: scrolled ? "blur(24px)" : "blur(0px)",
          }}
          transition={
            scrolled
              ? { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              : {
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                  // Surface snaps off instantly so no tint lingers while the bar expands back.
                  backgroundColor: { duration: 0 },
                }
          }
          className="flex w-full items-center justify-between gap-4 px-5 motion-reduce:transition-none"
        >
          <Logo light />
          <nav
            ref={navRef}
            onMouseLeave={() => setDrop(null)}
            className="relative hidden items-center gap-0 text-[14px] font-medium xl:flex"
            aria-label="Primary"
          >
            {links.map((l) =>
              l.children ? (
                <div
                  key={l.label}
                  ref={(el) => {
                    itemRefs.current[l.label] = el;
                  }}
                  className="relative"
                  onMouseEnter={() => setDrop(l.label)}
                >
                  <div
                    className={`link-fade font-display flex items-center gap-1 rounded-full px-3 py-2 tracking-tight ${navText}`}
                  >
                    {l.href === "#" ? (
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={drop === l.label}
                        onClick={() => setDrop(drop === l.label ? null : l.label)}
                        className="flex items-center gap-1"
                      >
                        {l.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${drop === l.label ? "rotate-180" : ""}`}
                        />
                      </button>
                    ) : (
                      <>
                        <a href={l.href}>{l.label}</a>
                        <button
                          type="button"
                          aria-label={`More ${l.label} links`}
                          aria-haspopup="true"
                          aria-expanded={drop === l.label}
                          onClick={() => setDrop(drop === l.label ? null : l.label)}
                          className="flex items-center"
                        >
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${drop === l.label ? "rotate-180" : ""}`}
                          />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className={`link-fade font-display rounded-full px-3 py-2 tracking-tight ${navText}`}
                >
                  {l.label}
                </a>
              )
            )}
            <AnimatePresence>
              {active?.children && (
                <motion.div
                  key="morph-panel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.15 }}
                  className="pointer-events-none absolute inset-x-0 top-full"
                >
                  <div className={`pointer-events-auto ${scrolled ? "h-4" : "h-2"}`} aria-hidden="true" />
                  <motion.div
                    initial={false}
                    animate={{ x: panelX }}
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }
                    }
                    className={`pointer-events-none absolute left-0 w-max ${scrolled ? "top-4" : "top-2"}`}
                  >
                    <motion.div
                      layout
                      transition={
                        reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }
                      }
                      className="pointer-events-auto w-[560px] max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-black/85 p-2 text-white shadow-xl backdrop-blur-xl"
                    >
                      <div className="flex gap-2">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.div
                            key={active.label}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.15 }}
                            className="w-[280px] shrink-0"
                          >
                            {items.map((c) => (
                              <a
                                key={c.label}
                                href={c.href}
                                onMouseEnter={() => setHovered(c.label)}
                                onFocus={() => setHovered(c.label)}
                                onClick={() => setDrop(null)}
                                className={`block rounded-xl px-4 py-3 transition-colors duration-150 ${
                                  (hovered ?? items[0]?.label) === c.label
                                    ? "bg-white/10"
                                    : "hover:bg-white/5"
                                }`}
                              >
                                <p className="text-[15px] font-semibold leading-snug text-white">
                                  {c.label}
                                </p>
                                <p className="mt-0.5 text-[13px] leading-snug text-white/60">
                                  {c.desc}
                                </p>
                              </a>
                            ))}
                          </motion.div>
                        </AnimatePresence>
                        <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-xl">
                          <AnimatePresence initial={false}>
                            {preview && (
                              <motion.div
                                key={preview.img}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: reduce ? 0 : 0.2 }}
                                className="absolute inset-0"
                              >
                                <Image
                                  src={preview.img}
                                  alt=""
                                  fill
                                  sizes="280px"
                                  className="object-cover"
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
          <div className="hidden items-center gap-2 xl:flex">
            <Link
              href="/contact"
              className="btn-press btn-roll inline-flex items-center gap-1.5 rounded-lg bg-yellow px-5 py-2.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
            >
              <span className="btn-roll-text">
                <RollingText text="Book a Consultation" />
              </span>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full border xl:hidden ${lightTop ? "border-navy/30 text-navy" : "border-white/30 text-white"}`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile"
            className={`fixed inset-x-4 z-50 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-2xl border border-line bg-white p-4 shadow-xl transition-[top] duration-300 xl:hidden ${scrolled ? "top-[80px]" : "top-[76px]"}`}
          >
            <div className="flex flex-col">
              {links.map((l) =>
                l.children ? (
                  <div key={l.label}>
                    <button
                      type="button"
                      aria-expanded={drop === l.label}
                      onClick={() => setDrop(drop === l.label ? null : l.label)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 font-display text-2xl font-medium tracking-tight text-navy"
                    >
                      {l.label}
                      <ChevronDown
                        size={20}
                        className={`shrink-0 transition-transform duration-200 ${drop === l.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {drop === l.label && (
                      <div className="mb-1 ml-3 space-y-0.5 border-l border-line pl-3">
                        {l.children.map((c) => (
                          <a
                            key={c.label}
                            href={c.href}
                            onClick={() => {
                              setOpen(false);
                              setDrop(null);
                            }}
                            className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-navy/80"
                          >
                            {c.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 font-display text-2xl font-medium tracking-tight text-navy"
                  >
                    {l.label}
                  </a>
                )
              )}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-press mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-yellow px-5 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.08em] text-navy"
              >
                Book a Consultation
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
