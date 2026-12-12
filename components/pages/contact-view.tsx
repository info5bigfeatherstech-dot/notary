"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import {
  BookingForm,
  photoUrl,
  useCopy,
} from "@/components/sections/page-sections";
import { Reveal } from "@/components/ui/reveal";
import { contact, images } from "@/data/site";

export function ContactView() {
  const copy = useCopy();

  return (
    <PageShell>
      {/* Compact Header */}
      <section className="border-b border-mist bg-white px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-charcoal/65"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-navy">Contact</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-gold-dark">
                {copy.contactEyebrow}
              </p>
              <h1 className="mt-2 font-sans text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-tight text-navy">
                {copy.contactTitle}
              </h1>
              <p className="mt-3 text-sm leading-7 text-charcoal/80 sm:text-base">
                {copy.contactIntro}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2.5 rounded-lg border border-mist bg-ivory px-4 py-2.5 text-xs sm:text-sm">
                <Clock3 size={17} className="shrink-0 text-gold-hover" />
                <div>
                  <span className="block font-bold text-navy">
                    {copy.hoursLabel}
                  </span>
                  <span className="text-charcoal/75">{copy.utility.hours}</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-mist bg-ivory px-4 py-2.5 text-xs sm:text-sm">
                <MapPin size={17} className="shrink-0 text-gold-hover" />
                <div>
                  <span className="block font-bold text-navy">
                    {contact.city}
                  </span>
                  <span className="text-charcoal/75">Near Collector Office</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Split Enquiry Desk */}
      <section className="bg-ivory px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal className="rounded-card border border-mist bg-white p-5 shadow-card sm:p-8">
            <div className="mb-6 border-b border-mist pb-4">
              <h2 className="font-sans text-xl font-bold text-navy sm:text-2xl">
                Service Enquiry &amp; Visit Request
              </h2>
              <p className="mt-1 text-xs text-charcoal/70 sm:text-sm">
                Select your required service and preferred time slot. Drafts are
                saved automatically on your device.
              </p>
            </div>
            <BookingForm />
          </Reveal>

          <Reveal className="space-y-5">
            <div className="rounded-card border border-mist bg-white p-6 shadow-card">
              <h2 className="font-sans text-xl font-bold text-navy">
                {copy.contactDetails}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-wide text-gold-dark">
                {contact.name}
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                {contact.address && (
                  <div className="flex gap-3">
                    <MapPin
                      className="mt-0.5 shrink-0 text-gold-hover"
                      size={18}
                    />
                    <div>
                      <dt className="font-bold text-navy">
                        {copy.addressLabel}
                      </dt>
                      <dd className="mt-1 text-charcoal/80">
                        {contact.address}
                      </dd>
                    </div>
                  </div>
                )}

                {contact.phone && (
                  <div className="flex gap-3">
                    <Phone
                      className="mt-0.5 shrink-0 text-gold-hover"
                      size={18}
                    />
                    <div>
                      <dt className="font-bold text-navy">Phone</dt>
                      <dd>
                        <a
                          className="text-charcoal/80 underline decoration-gold underline-offset-2"
                          href={`tel:${contact.phone}`}
                        >
                          {contact.phoneDisplay || contact.phone}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}

                {contact.email && (
                  <div className="flex gap-3">
                    <Mail
                      className="mt-0.5 shrink-0 text-gold-hover"
                      size={18}
                    />
                    <div>
                      <dt className="font-bold text-navy">Email</dt>
                      <dd>
                        <a
                          className="break-words text-charcoal/80 underline decoration-gold underline-offset-2"
                          href={`mailto:${contact.email}`}
                        >
                          {contact.emailDisplay || contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Clock3
                    className="mt-0.5 shrink-0 text-gold-hover"
                    size={18}
                  />
                  <div>
                    <dt className="font-bold text-navy">{copy.hoursLabel}</dt>
                    <dd className="text-charcoal/80">{copy.utility.hours}</dd>
                  </div>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-5 text-charcoal/70">
                {copy.contactNote}
              </p>

              {contact.whatsapp && (
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-deepNavy"
                >
                  <MessageCircle size={17} />
                  {copy.whatsapp}
                </a>
              )}
            </div>

            <div className="relative h-48 overflow-hidden rounded-card border border-mist shadow-card">
              <Image
                src={photoUrl(images.office, 1000, 480)}
                width={1000}
                height={480}
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt="Deshmukh Stamp and Setu Kendra office"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-card border border-mist bg-navy p-5 text-white shadow-card">
              <h3 className="font-sans text-base font-bold text-gold">
                Helpful before you visit
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-white/85 sm:text-sm">
                <li className="flex items-start gap-2">
                  <FileCheck2 size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>
                    Check common documents on our{" "}
                    <Link
                      href="/process"
                      className="font-semibold text-gold underline underline-offset-2"
                    >
                      Process &amp; Checklist
                    </Link>{" "}
                    page.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <span>
                    Review how government &amp; service charges work on{" "}
                    <Link
                      href="/pricing"
                      className="font-semibold text-gold underline underline-offset-2"
                    >
                      Pricing
                    </Link>
                    .
                  </span>
                </li>
              </ul>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:underline"
              >
                Browse all 6 service verticals
                <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
