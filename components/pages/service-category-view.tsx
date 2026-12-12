"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { iconMap, photoUrl, useCopy } from "@/components/sections/page-sections";
import { services } from "@/data/site";
import { slugifyService } from "@/data/service-details";
import { useBookingStore } from "@/store/booking";

type ServiceCategory = (typeof services)[number];

const shortLabelMap: Record<string, string> = {
  "legal-documentation": "Legal & Docs",
  "government-certificates": "Setu Certificates",
  "business-taxation": "Business & Tax",
  "rto-insurance-passport": "RTO & Passport",
  "education-recruitment": "Education & Jobs",
  "land-property-digital": "Land & Digital",
};

function CategoryContent({ category }: { category: ServiceCategory }) {
  const copy = useCopy();
  const setService = useBookingStore((state) => state.setService);
  const searchParams = useSearchParams();
  const highlightedItem = searchParams.get("item");
  const Icon = iconMap[category.icon];

  return (
    <>
      {/* Focused Category Header */}
      <section className="bg-deepNavy px-4 py-10 text-white sm:px-6 sm:py-14">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-white/65"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href="/services" className="hover:text-gold">
              Services
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-gold">{category.name}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy px-3.5 py-1.5 text-xs font-semibold text-gold">
                <Icon size={15} />
                <span>Service Category</span>
              </div>
              <h1 className="mt-4 font-sans text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold leading-tight">
                {category.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                {category.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  onClick={() =>
                    setService(highlightedItem || category.name)
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-hover"
                >
                  {highlightedItem
                    ? `Enquire for ${highlightedItem}`
                    : `Enquire for ${category.name.split(" & ")[0]}`}
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/process"
                  className="rounded-md border border-white/35 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
                >
                  Document Checklist
                </Link>
              </div>
            </div>

            <div className="relative h-52 overflow-hidden rounded-card border border-white/15 shadow-xl sm:h-64">
              <Image
                src={photoUrl(category.image, 960, 600)}
                width={960}
                height={600}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt={category.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Switcher (No Scrollbar) */}
      <section
        aria-label="Switch service category"
        className="border-b border-mist bg-white px-4 py-4 sm:px-6"
      >
        <div className="mx-auto grid max-w-site grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((cat) => {
            const CatIcon = iconMap[cat.icon];
            const active = cat.id === category.id;
            return (
              <Link
                key={cat.id}
                href={`/services/${cat.id}`}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-navy bg-navy text-white shadow-sm"
                    : "border-mist bg-ivory/60 text-navy hover:border-gold hover:bg-white"
                }`}
              >
                <CatIcon
                  size={16}
                  className={`shrink-0 ${
                    active
                      ? "text-gold"
                      : "text-gold-dark transition group-hover:text-gold-hover"
                  }`}
                />
                <span className="truncate">
                  {shortLabelMap[cat.id] ?? cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Sub-categories for this category */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-site">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-sans text-xl font-bold text-navy sm:text-2xl">
                Available services in this category
              </h2>
              <p className="mt-1 text-sm text-charcoal/75">
                Choose any service below to pre-fill your enquiry or visit
                request.
              </p>
            </div>
            <span className="text-xs font-semibold text-charcoal/65">
              {category.items.length} services
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => {
              const isSelected = highlightedItem === item;
              return (
                <div
                  key={item}
                  className={`flex flex-col justify-between rounded-card border bg-white p-5 shadow-card transition ${
                    isSelected
                      ? "border-gold ring-2 ring-gold/40"
                      : "border-mist hover:border-gold/70"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ivory text-gold-hover">
                        <FileCheck2 size={18} />
                      </span>
                      {isSelected && (
                        <span className="rounded-full bg-gold/25 px-2.5 py-0.5 text-[11px] font-bold text-navy">
                          Selected
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-sans text-base font-bold text-navy sm:text-lg">
                      {item}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-charcoal/75">
                      Documentation, verification check, and application
                      assistance at our Chandrapur Kendra.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-mist pt-3.5">
                    <Link
                      href={`/services/${category.id}/${slugifyService(item)}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-mist bg-ivory/60 px-3 py-2 text-xs font-bold text-navy transition hover:border-gold hover:bg-white sm:text-sm"
                    >
                      View details
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setService(item)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                        isSelected
                          ? "bg-gold text-navy hover:bg-gold-hover"
                          : "bg-navy text-white hover:bg-deepNavy"
                      }`}
                    >
                      Enquire
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Common Documents to Keep Handy */}
          <div className="mt-10 rounded-card border border-mist bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex-1">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-gold-dark">
                  <ShieldCheck size={16} />
                  PREPARATION
                </p>
                <h2 className="mt-1 font-sans text-lg font-bold text-navy sm:text-xl">
                  {copy.bringTitle}
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {copy.bring.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2 text-sm text-charcoal"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-gold-hover"
                      />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-md border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
                >
                  Check Fee Structure
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceCategoryView({
  category,
}: {
  category: ServiceCategory;
}) {
  return (
    <PageShell>
      <Suspense fallback={null}>
        <CategoryContent category={category} />
      </Suspense>
    </PageShell>
  );
}
