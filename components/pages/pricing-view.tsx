"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileSpreadsheet,
  Landmark,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { photoUrl, useCopy } from "@/components/sections/page-sections";
import { Reveal } from "@/components/ui/reveal";
import { images, pricing } from "@/data/site";
import { useBookingStore } from "@/store/booking";

const chargeFactors = [
  {
    title: "Stamp Denomination & Regulations",
    body: "Stamp papers of different denominations are subject to stock availability and applicable government regulations.",
  },
  {
    title: "Drafting Scope & Language",
    body: "Charges depend on document type, number of pages or clauses, and Marathi / English drafting requirements.",
  },
  {
    title: "Statutory & Portal Norms",
    body: "Government fees and statutory portal charges are separate from service charges and follow official department norms.",
  },
] as const;

export function PricingView() {
  const copy = useCopy();
  const setService = useBookingStore((state) => state.setService);

  return (
    <PageShell>
      {/* Ledger Header */}
      <section className="border-b border-mist bg-white px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs text-charcoal/65"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-navy">Pricing</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-gold-dark">
                {copy.pricingEyebrow}
              </p>
              <h1 className="mt-3 font-sans text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-tight capitalize text-navy">
                {copy.pricingTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/80 sm:text-base">
                {copy.pricingIntro}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-hover"
                >
                  Ask for Applicable Charges
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/services"
                  className="rounded-md border border-mist bg-ivory px-5 py-2.5 text-sm font-semibold text-navy hover:border-gold"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="relative h-52 overflow-hidden rounded-card border border-mist shadow-card sm:h-64">
              <Image
                src={photoUrl(images.pricing, 1200, 620)}
                width={1200}
                height={620}
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                alt="Legal books and documentation desk"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-bold tracking-wider text-gold">
                  UPFRONT CLARITY
                </p>
                <p className="mt-1 font-sans text-lg font-bold sm:text-xl">
                  {copy.feesNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Part Fee Structure Breakdown */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-site">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-card border border-mist bg-white p-6 shadow-card sm:p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                  <Landmark size={21} />
                </span>
                <h2 className="mt-4 font-sans text-xl font-bold text-navy">
                  1. {copy.feeTable[1]}
                </h2>
                <p className="mt-2 text-sm leading-6 text-charcoal/80">
                  Includes official stamp paper denominations, Setu /
                  government portal fees, statutory registration charges, and
                  departmental challans set by government regulations.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-navy">
                  <li className="flex items-center gap-2">
                    <Check size={15} className="text-gold-hover" />
                    Billed as per official government norms
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={15} className="text-gold-hover" />
                    Separate from drafting or assistance fees
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="h-full rounded-card border border-mist bg-white p-6 shadow-card sm:p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold">
                  <FileSpreadsheet size={21} />
                </span>
                <h2 className="mt-4 font-sans text-xl font-bold text-navy">
                  2. {copy.feeTable[2]}
                </h2>
                <p className="mt-2 text-sm leading-6 text-charcoal/80">
                  Covers Marathi &amp; English drafting, preliminary document
                  checking, online form filling, scanning/uploading, and
                  procedural assistance at our Kendra.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-navy">
                  <li className="flex items-center gap-2">
                    <Check size={15} className="text-gold-hover" />
                    Varies by service type and complexity
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={15} className="text-gold-hover" />
                    Confirmed clearly before any work begins
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Fee Table / Mobile Cards */}
          <Reveal className="mt-10">
            <h2 className="mb-5 font-sans text-2xl font-bold text-navy">
              Fee overview by service category
            </h2>

            <div className="space-y-3 sm:hidden">
              {pricing.map((row) => (
                <div
                  key={row.service}
                  className="rounded-card border border-mist bg-white p-4 shadow-card"
                >
                  <p className="font-semibold text-navy">{row.service}</p>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-charcoal/70">{copy.feeTable[1]}</dt>
                      <dd className="text-right font-medium text-charcoal">
                        {row.fee}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-charcoal/70">{copy.feeTable[2]}</dt>
                      <dd className="text-right text-charcoal">
                        {row.optional}
                      </dd>
                    </div>
                  </dl>
                  <Link
                    href="/contact"
                    onClick={() => setService(row.service)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-navy underline decoration-gold underline-offset-4"
                  >
                    Request exact quote <ArrowRight size={13} />
                  </Link>
                </div>
              ))}
            </div>

            <div className="hidden overflow-x-auto rounded-card border border-mist bg-white shadow-card sm:block">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    {copy.feeTable.map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-6 py-4 font-semibold"
                      >
                        {heading}
                      </th>
                    ))}
                    <th scope="col" className="px-6 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {pricing.map((row) => (
                    <tr key={row.service} className="even:bg-ivory/60">
                      <th
                        scope="row"
                        className="px-6 py-4 font-semibold text-navy"
                      >
                        {row.service}
                      </th>
                      <td className="px-6 py-4 text-charcoal">{row.fee}</td>
                      <td className="px-6 py-4 text-charcoal">{row.optional}</td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          href="/contact"
                          onClick={() => setService(row.service)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-mist bg-ivory px-3 py-1.5 text-xs font-bold text-navy transition hover:border-gold hover:bg-gold/20"
                        >
                          Confirm fee
                          <ArrowRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What Affects Total Charges */}
      <section className="border-t border-mist bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-site">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-sans text-2xl font-bold text-navy">
              What determines your final fee
            </h2>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-gold-dark">
              <Scale size={16} />
              TRANSPARENT PRE-WORK CONFIRMATION
            </span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {chargeFactors.map((factor) => (
              <div
                key={factor.title}
                className="rounded-card border border-mist bg-ivory/60 p-5"
              >
                <h3 className="font-sans text-base font-bold text-navy">
                  {factor.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/80">
                  {factor.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-card border border-gold/40 bg-navy p-6 text-white">
            <div className="flex items-start gap-3">
              <ShieldCheck size={24} className="mt-0.5 shrink-0 text-gold" />
              <div>
                <h3 className="font-sans text-lg font-bold">
                  Want to confirm charges before visiting?
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Send your service requirement and we will share the document
                  checklist and applicable fees upfront.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-hover"
            >
              {copy.book}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
