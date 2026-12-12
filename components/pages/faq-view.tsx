"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Search,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { useCopy } from "@/components/sections/page-sections";
import { faqCategories, faqs, type FaqCategory } from "@/data/site";
import { useUIStore } from "@/store/ui";

const quickTopics = [
  "stamp paper",
  "rent agreement",
  "7/12",
  "caste",
  "PAN",
  "WhatsApp",
] as const;

export function FaqView() {
  const copy = useCopy();
  const reduceMotion = useReducedMotion();
  const activeId = useUIStore((state) => state.activeFaqId);
  const setActiveId = useUIStore((state) => state.setActiveFaqId);
  const [selectedCategory, setSelectedCategory] = useState<"All" | FaqCategory>(
    "All",
  );
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: faqs.length };
    for (const faq of faqs) {
      counts[faq.category] = (counts[faq.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredFaqs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqs
      .map((faq, idx) => ({ ...faq, originalIndex: idx }))
      .filter((faq) => {
        const matchesCat =
          selectedCategory === "All" || faq.category === selectedCategory;
        if (!matchesCat) return false;
        if (!normalized) return true;
        return (
          faq.question.toLowerCase().includes(normalized) ||
          faq.answer.toLowerCase().includes(normalized)
        );
      });
  }, [query, selectedCategory]);

  return (
    <PageShell>
      {/* Knowledge-Base Search Hero */}
      <section className="bg-deepNavy px-4 py-12 text-center text-white sm:px-6 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center gap-1.5 text-xs text-white/70"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-gold">FAQ</span>
          </nav>

          <p className="text-xs font-bold tracking-[0.2em] text-gold">
            {copy.faqEyebrow}
          </p>
          <h1 className="mt-3 font-sans text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-tight">
            {copy.faqTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            {copy.faqIntro}
          </p>

          <div className="relative mx-auto mt-7 max-w-xl">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/55"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveId(null);
              }}
              placeholder="Search questions (e.g., stamp paper, rent agreement, 7/12, caste, PAN)..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-md border border-white/20 bg-white py-3 pl-11 pr-4 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-gold focus:outline-none sm:text-base"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-white/65">Popular topics:</span>
            {quickTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setQuery(topic);
                  setSelectedCategory("All");
                  setActiveId(null);
                }}
                className="rounded-full border border-white/25 bg-navy/70 px-3 py-1 text-white/85 transition hover:border-gold hover:text-gold"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Sidebar + Accordion */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-[280px_1fr]">
          {/* Left Sticky Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-mist bg-white p-4 shadow-card">
              <p className="mb-3 px-2 text-xs font-bold tracking-wider text-gold-dark">
                CATEGORIES
              </p>
              <div
                className="flex flex-wrap gap-2 lg:flex-col"
                role="group"
                aria-label="Filter FAQs by category"
              >
                {faqCategories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setActiveId(null);
                      }}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-xs font-semibold transition sm:text-sm ${
                        active
                          ? "bg-navy text-white"
                          : "bg-ivory/70 text-navy hover:bg-gold/15"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] ${
                          active
                            ? "bg-gold text-navy"
                            : "bg-white text-charcoal/70"
                        }`}
                      >
                        {categoryCounts[cat] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-card border border-mist bg-navy p-5 text-white shadow-card">
              <HelpCircle size={22} className="text-gold" />
              <h2 className="mt-3 font-sans text-lg font-bold">
                Still have a question?
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-white/80">
                Share your document requirement and we will guide you on the
                exact checklist and procedure.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-xs font-bold text-navy hover:bg-gold-hover sm:text-sm"
              >
                {copy.book}
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Right FAQ Accordion */}
          <div>
            <div className="mb-4 flex items-center justify-between text-xs text-charcoal/70 sm:text-sm">
              <span>
                Showing{" "}
                <strong className="text-navy">{filteredFaqs.length}</strong>{" "}
                {filteredFaqs.length === 1 ? "question" : "questions"}
                {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
              </span>
              {(query || selectedCategory !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("All");
                    setActiveId(null);
                  }}
                  className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-hover"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-card border border-mist bg-white p-8 text-center shadow-card">
                  <p className="font-semibold text-navy">
                    No matching questions found.
                  </p>
                  <p className="mt-1 text-sm text-charcoal/75">
                    Try clearing your search or contact us directly for specific
                    guidance.
                  </p>
                </div>
              ) : (
                filteredFaqs.map((faq) => {
                  const isOpen = activeId === faq.originalIndex;
                  const panelId = `faq-page-panel-${faq.originalIndex}`;
                  const buttonId = `faq-page-button-${faq.originalIndex}`;
                  return (
                    <div
                      key={faq.originalIndex}
                      className="overflow-hidden rounded-card border border-mist bg-white shadow-card"
                    >
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setActiveId(isOpen ? null : faq.originalIndex)
                        }
                        className="flex w-full items-start justify-between gap-4 p-5 text-left transition hover:bg-ivory/40"
                      >
                        <div>
                          <span className="mb-1.5 inline-block rounded bg-ivory px-2 py-0.5 text-[11px] font-semibold text-gold-dark">
                            {faq.category}
                          </span>
                          <p className="font-sans text-base font-bold text-navy sm:text-lg">
                            {faq.question}
                          </p>
                        </div>
                        <ChevronDown
                          size={19}
                          className={`mt-1 shrink-0 text-navy transition-transform ${
                            isOpen ? "rotate-180 text-gold-hover" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={
                              reduceMotion
                                ? false
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reduceMotion ? undefined : { height: 0, opacity: 0 }
                            }
                            transition={{ duration: reduceMotion ? 0 : 0.22 }}
                            className="overflow-hidden border-t border-mist bg-ivory/40"
                          >
                            <p className="p-5 text-sm leading-7 text-charcoal/85 sm:text-base">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
