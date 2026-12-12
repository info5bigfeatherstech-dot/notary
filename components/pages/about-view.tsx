"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronRight,
  Clock3,
  Languages,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { photoUrl, useCopy } from "@/components/sections/page-sections";
import { Reveal } from "@/components/ui/reveal";
import { contact, images, serviceCommitments, services } from "@/data/site";

export function AboutView() {
  const copy = useCopy();

  return (
    <PageShell>
      {/* Asymmetric Editorial Story Hero */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs text-charcoal/65"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-navy">About</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
            <Reveal className="relative mx-auto w-full max-w-sm">
              <div
                className="absolute -inset-3 rounded-card border border-gold/40"
                aria-hidden="true"
              />
              <Image
                src={photoUrl(images.notaryPortrait, 720, 880)}
                width={720}
                height={880}
                priority
                sizes="(max-width: 1024px) 384px, 384px"
                alt="Deshmukh Stamp and Setu Kendra in Chandrapur"
                className="relative aspect-[4/5] w-full rounded-card object-cover shadow-card"
              />
              <div className="absolute -bottom-4 left-4 right-4 rounded-card border border-gold/40 bg-navy p-4 text-white shadow-lg">
                <p className="text-xs font-bold tracking-wider text-gold">
                  {contact.city.toUpperCase()}
                </p>
                <p className="mt-0.5 font-sans text-sm font-bold sm:text-base">
                  {contact.name}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <p className="text-xs font-bold tracking-[0.2em] text-gold-dark">
                {copy.aboutEyebrow}
              </p>
              <h1 className="mt-3 font-sans text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-tight text-navy">
                {copy.aboutTitle}
              </h1>
              <p className="mt-5 text-sm leading-7 text-charcoal/85 sm:text-base">
                {copy.aboutBody}
              </p>

              <blockquote className="mt-7 border-l-4 border-gold bg-white px-5 py-4 font-sans text-lg italic leading-relaxed text-navy shadow-card sm:text-xl">
                {copy.aboutQuote}
              </blockquote>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg border border-mist bg-white p-3.5">
                  <Languages
                    size={20}
                    className="mt-0.5 shrink-0 text-gold-hover"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy">
                      Marathi &amp; English
                    </p>
                    <p className="text-xs text-charcoal/70">
                      Bilingual drafting &amp; affidavits
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-lg border border-mist bg-white p-3.5">
                  <Building2
                    size={20}
                    className="mt-0.5 shrink-0 text-gold-hover"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy">
                      6 Service Verticals
                    </p>
                    <p className="text-xs text-charcoal/70">
                      Legal, Setu, Business, RTO &amp; Land
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 Core Practice Pillars */}
      <section className="border-t border-mist bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-site">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
                WHAT WE ASSIST WITH
              </p>
              <h2 className="mt-2 font-sans text-2xl font-bold text-navy sm:text-3xl">
                Core practice &amp; service areas
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy underline decoration-gold underline-offset-4 hover:text-gold-hover"
            >
              Explore all {services.length} verticals
              <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {copy.practiceAreas.map((area, index) => (
              <Reveal key={area} delay={index * 0.05}>
                <div className="flex h-full items-start gap-4 rounded-card border border-mist bg-ivory/60 p-6 transition hover:border-gold">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy font-sans text-sm font-bold text-gold">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-bold text-navy">
                      {area}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-charcoal/75">
                      {services[index]?.description ??
                        "Careful documentation, verification checks and online filing assistance."}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy/80">
                      {services[index]?.items.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-1"
                        >
                          <Check size={12} className="text-gold-hover" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Commitments */}
      <section className="border-t border-mist bg-ivory px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-site">
          <Reveal className="mb-10 text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
              OUR COMMITMENT
            </p>
            <h2 className="mt-2 font-sans text-2xl font-bold text-navy sm:text-3xl">
              A clear, careful experience for every visitor
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {serviceCommitments.map((item, idx) => {
              const Icon =
                idx === 0 ? Award : idx === 1 ? ShieldCheck : Check;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <article className="h-full rounded-card border border-mist bg-white p-6 shadow-card">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">
                      <Icon size={21} />
                    </span>
                    <h3 className="mt-4 font-sans text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-charcoal/80">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prime Location Spotlight */}
      <section className="bg-deepNavy px-4 py-14 text-white sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-site items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold">
              PRIME CHANDRAPUR LOCATION
            </p>
            <h2 className="mt-2 font-sans text-2xl font-bold sm:text-3xl">
              Visit us near Collector Office, RTO Office Road
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Conveniently located near key administrative and RTO offices in
              Chandrapur, so you can complete documentation, stamp papers, and
              online submissions without unnecessary travel.
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-lg border border-white/15 bg-navy/70 p-4">
                <MapPin size={19} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <dt className="text-xs font-bold text-gold">ADDRESS</dt>
                  <dd className="mt-1 text-sm text-white/85">
                    {contact.address}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-white/15 bg-navy/70 p-4">
                <Clock3 size={19} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <dt className="text-xs font-bold text-gold">WORKING HOURS</dt>
                  <dd className="mt-1 text-sm text-white/85">
                    {copy.utility.hours}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-hover"
              >
                {copy.book}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/faq"
                className="rounded-md border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:border-gold hover:text-gold"
              >
                Read Common FAQs
              </Link>
            </div>
          </div>

          <div className="relative h-64 overflow-hidden rounded-card border border-white/15 shadow-2xl sm:h-80">
            <Image
              src={photoUrl(images.office, 900, 680)}
              width={900}
              height={680}
              sizes="(max-width: 1024px) 100vw, 40vw"
              alt="Deshmukh Stamp and Setu Kendra office environment"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
