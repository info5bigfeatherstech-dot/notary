"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { iconMap, useCopy } from "@/components/sections/page-sections";
import { contact, services } from "@/data/site";
import { getServiceDetail, slugifyService } from "@/data/service-details";
import { useBookingStore } from "@/store/booking";

type ServiceCategory = (typeof services)[number];

export function ServiceDetailView({
  category,
  item,
}: {
  category: ServiceCategory;
  item: string;
}) {
  const copy = useCopy();
  const setService = useBookingStore((state) => state.setService);
  const Icon = iconMap[category.icon];
  const detail = getServiceDetail(category.name, item);
  const siblings = category.items.filter((s) => s !== item);

  return (
    <PageShell>
      {/* Focused Sub-Category Header */}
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
            <Link href={`/services/${category.id}`} className="hover:text-gold">
              {category.name}
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-gold">{item}</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Link
                href={`/services/${category.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy px-3.5 py-1.5 text-xs font-semibold text-gold transition hover:border-gold"
              >
                <Icon size={14} />
                <span>{category.name}</span>
              </Link>
              <h1 className="mt-4 font-sans text-[clamp(1.85rem,3.8vw,2.7rem)] font-bold leading-tight">
                {item}
              </h1>
              <p className="mt-3 text-sm leading-7 text-white/80 sm:text-base">
                {detail.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact"
                onClick={() => setService(item)}
                className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-bold text-navy transition hover:bg-gold-hover"
              >
                Enquire for {item}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Detail Body */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
          {/* Left: Assistance & Document Checklist */}
          <div className="space-y-6">
            <div className="rounded-card border border-mist bg-white p-6 shadow-card sm:p-7">
              <h2 className="font-sans text-xl font-bold text-navy">
                How we assist with {item}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.whatWeAssist.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-6 text-charcoal sm:text-base"
                  >
                    <Check
                      size={18}
                      className="mt-1 shrink-0 text-gold-hover"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-mist bg-white p-6 shadow-card sm:p-7">
              <div className="flex items-center gap-2.5">
                <FileText size={20} className="text-gold-hover" />
                <h2 className="font-sans text-xl font-bold text-navy">
                  Documents to keep handy
                </h2>
              </div>
              <p className="mt-1.5 text-xs text-charcoal/70 sm:text-sm">
                Exact requirements may vary depending on your specific case.
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {detail.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 rounded-lg border border-mist/80 bg-ivory/50 p-3.5 text-sm text-charcoal"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-gold-hover"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-card border border-gold/40 bg-white p-5 shadow-card">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-gold-hover"
              />
              <div>
                <p className="text-sm font-bold text-navy">
                  Verification &amp; Procedure Note
                </p>
                <p className="mt-1 text-sm leading-6 text-charcoal/80">
                  {detail.presenceNote}
                </p>
              </div>
            </div>

            <div>
              <Link
                href={`/services/${category.id}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-gold-hover"
              >
                <ArrowLeft size={15} />
                Back to {category.name}
              </Link>
            </div>
          </div>

          {/* Right: Enquiry Card & Sibling Services */}
          <aside className="space-y-6">
            <div className="rounded-card border border-mist bg-navy p-6 text-white shadow-card">
              <h2 className="font-sans text-lg font-bold text-white">
                Ready to start?
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Share your requirement for{" "}
                <strong className="text-gold">{item}</strong> and we will guide
                you on the exact document checklist and applicable charges.
              </p>

              <dl className="mt-5 space-y-3 border-t border-white/15 pt-4 text-xs text-white/80">
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                  <span>{contact.address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock3 size={15} className="mt-0.5 shrink-0 text-gold" />
                  <span>{copy.utility.hours}</span>
                </div>
              </dl>

              <Link
                href="/contact"
                onClick={() => setService(item)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-bold text-navy transition hover:bg-gold-hover"
              >
                {copy.book}
                <ArrowRight size={15} />
              </Link>
            </div>

            {siblings.length > 0 && (
              <div className="rounded-card border border-mist bg-white p-5 shadow-card">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
                  More in {category.name.split(" & ")[0]}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {siblings.map((sibling) => (
                    <li key={sibling}>
                      <Link
                        href={`/services/${category.id}/${slugifyService(sibling)}`}
                        className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-navy transition hover:bg-ivory"
                      >
                        <span>{sibling}</span>
                        <ArrowRight size={14} className="text-gold-hover" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
