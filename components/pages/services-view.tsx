"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  FileCheck2,
  Languages,
  MapPin,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { iconMap, photoUrl, useCopy } from "@/components/sections/page-sections";
import { services } from "@/data/site";

export function ServicesView() {
  const copy = useCopy();

  return (
    <PageShell>
      {/* Clean Editorial Header */}
      <section className="border-b border-white/10 bg-deepNavy px-4 py-10 text-white sm:px-6 sm:py-14">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-white/65"
          >
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="text-gold">Services</span>
          </nav>

          <div className="max-w-2xl">
            <h1 className="font-sans text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold leading-tight">
              {copy.servicesTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Choose a service category below to view its specific services,
              required documents, and enquiry options.
            </p>
          </div>
        </div>
      </section>

      {/* Clean 6-Category Grid */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-site">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((category, index) => {
              const Icon = iconMap[category.icon];
              return (
                <Link
                  key={category.id}
                  href={`/services/${category.id}`}
                  className="group flex flex-col overflow-hidden rounded-card border border-mist bg-white shadow-card transition hover:-translate-y-1 hover:border-gold hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={photoUrl(category.image, 720, 420)}
                      width={720}
                      height={420}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-xs font-bold tracking-wider text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-gold">
                          <Icon size={20} strokeWidth={1.7} />
                        </span>
                        <h2 className="font-sans text-lg font-bold leading-snug text-navy">
                          {category.name}
                        </h2>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-charcoal/75">
                        {category.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-mist pt-4 text-sm font-bold text-navy">
                      <span className="text-xs font-semibold text-charcoal/65">
                        {category.items.length} services
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-navy group-hover:text-gold-hover">
                        Explore category
                        <ArrowRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calm Practical Assurances Strip */}
      <section className="border-t border-mist bg-white px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-site">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <Languages
                size={22}
                className="mt-0.5 shrink-0 text-gold-hover"
              />
              <div>
                <h3 className="font-sans text-base font-bold text-navy">
                  Marathi &amp; English Drafting
                </h3>
                <p className="mt-1 text-sm text-charcoal/75">
                  Affidavits, rent agreements and applications prepared in both
                  languages.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <FileCheck2
                size={22}
                className="mt-0.5 shrink-0 text-gold-hover"
              />
              <div>
                <h3 className="font-sans text-base font-bold text-navy">
                  Document Pre-Check
                </h3>
                <p className="mt-1 text-sm text-charcoal/75">
                  Preliminary verification of details before submission to avoid
                  delays.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <MapPin size={22} className="mt-0.5 shrink-0 text-gold-hover" />
              <div>
                <h3 className="font-sans text-base font-bold text-navy">
                  Near Collector Office
                </h3>
                <p className="mt-1 text-sm text-charcoal/75">
                  Conveniently located on RTO Office Road, Chandrapur,
                  Maharashtra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
