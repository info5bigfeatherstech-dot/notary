"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Fingerprint,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PageShell } from "@/components/sections/page-shell";
import { photoUrl, useCopy } from "@/components/sections/page-sections";
import { Reveal } from "@/components/ui/reveal";
import { images, steps } from "@/data/site";

const phaseDetails = [
  {
    youDo: "Tell us which service, certificate, or document you need.",
    weDo: "Identify the exact statutory form, stamp denomination, or portal workflow.",
    tip: "Multiple services can be planned together in a single visit.",
  },
  {
    youDo: "Share preliminary copies via WhatsApp or bring originals to our office.",
    weDo: "Check spellings, supporting proofs, and eligibility requirements before filing.",
    tip: "Pre-checking reduces avoidable rejections or repeat trips.",
  },
  {
    youDo: "Review the Marathi/English draft or complete biometric/notary signing.",
    weDo: "Prepare accurate legal drafts, upload documents, and submit online forms.",
    tip: "All applicable government and service fees are confirmed before work begins.",
  },
  {
    youDo: "Collect signed/printed documents or use your application reference.",
    weDo: "Assist with application status tracking where online tracking is available.",
    tip: "Timelines depend on the concerned government department's verification.",
  },
] as const;

const readinessTabs = [
  {
    id: "legal",
    label: "Legal & Stamp Docs",
    presence: "Physical signing / notary appearance when required",
    docs: [
      "Aadhaar Card / Government photo ID of parties",
      "Address proof of executants / witnesses",
      "Existing deed, agreement, or reference details",
      "Passport-size photographs (for agreements / gazette)",
    ],
  },
  {
    id: "certificates",
    label: "Setu & Certificates",
    presence: "Biometric / verification as per Setu & department norms",
    docs: [
      "Aadhaar Card & applicant photo ID",
      "Ration Card / Electricity Bill / Residence proof",
      "School Leaving Certificate / Birth or Caste proofs",
      "Income / Tehsil supporting declarations if applicable",
    ],
  },
  {
    id: "business",
    label: "Business & Taxation",
    presence: "OTP / e-KYC / video verification for DSC & GST",
    docs: [
      "PAN Card & Aadhaar Card of proprietor / partners",
      "Shop / office address proof & electricity bill",
      "Bank account details / cancelled cheque",
      "Passport-size photo & business activity details",
    ],
  },
  {
    id: "land",
    label: "Land, RTO & Education",
    presence: "Biometric / personal visit for Passport or specific filings",
    docs: [
      "Survey / Gat number or Property Card details",
      "RC / existing policy for vehicle insurance",
      "Marksheets, caste/income certificates for scholarships",
      "Passport-size photos & signature scan for online forms",
    ],
  },
] as const;

export function ProcessView() {
  const copy = useCopy();
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] =
    useState<(typeof readinessTabs)[number]["id"]>("legal");

  const currentTab =
    readinessTabs.find((t) => t.id === activeTab) ?? readinessTabs[0];
  const currentDetail = phaseDetails[activeStep];

  return (
    <PageShell>
      {/* Ivory Editorial Header */}
      <section className="border-b border-mist bg-ivory px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-site">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs text-charcoal/65"
          >
            <Link href="/" className="hover:text-navy">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span className="font-semibold text-navy">Process</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-gold-dark">
                {copy.processEyebrow}
              </p>
              <h1 className="mt-3 font-sans text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-tight text-navy">
                From first enquiry to final document — clear at every step
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/80 sm:text-base">
                Whether you need bilingual affidavit drafting, a Setu
                certificate, business registration, or a 7/12 extract, we verify
                your documents upfront so your application moves smoothly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-hover"
                >
                  Start an Enquiry
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md border border-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-gold"
                >
                  Browse All Services
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-card border border-mist bg-white p-2 shadow-card">
              <Image
                src={photoUrl(images.process, 800, 560)}
                width={800}
                height={560}
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt="Reviewing and preparing legal documentation"
                className="aspect-[16/10] w-full rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Phase Workflow Explorer */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-site">
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
              STEP-BY-STEP WORKFLOW
            </p>
            <h2 className="mt-2 font-sans text-2xl font-bold text-navy sm:text-3xl">
              {copy.processTitle}
            </h2>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
            <div className="space-y-3" role="tablist" aria-label="Process steps">
              {steps.map((step, index) => {
                const active = activeStep === index;
                return (
                  <button
                    key={step.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStep(index)}
                    className={`flex w-full items-start gap-4 rounded-card border p-4 text-left transition sm:p-5 ${
                      active
                        ? "border-navy bg-navy text-white shadow-card"
                        : "border-mist bg-ivory/60 text-navy hover:border-gold"
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${
                        active
                          ? "bg-gold text-navy"
                          : "bg-white text-navy border border-mist"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-sans text-base font-bold capitalize sm:text-lg">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm leading-6 ${
                          active ? "text-white/80" : "text-charcoal/75"
                        }`}
                      >
                        {step.body}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="flex flex-col justify-between rounded-card border border-mist bg-ivory p-6 shadow-card sm:p-8"
            >
              <div>
                <span className="inline-block rounded-full bg-gold/25 px-3 py-1 text-xs font-bold tracking-wider text-navy">
                  PHASE {String(activeStep + 1).padStart(2, "0")} DETAILS
                </span>
                <h3 className="mt-4 font-sans text-2xl font-bold capitalize text-navy">
                  {steps[activeStep].title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/80 sm:text-base">
                  {steps[activeStep].body}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-mist bg-white p-4">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-gold-dark">
                      <UserCheck size={15} />
                      WHAT YOU DO
                    </p>
                    <p className="mt-2 text-sm leading-6 text-charcoal">
                      {currentDetail.youDo}
                    </p>
                  </div>
                  <div className="rounded-lg border border-mist bg-white p-4">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-navy">
                      <ClipboardCheck size={15} className="text-gold-hover" />
                      WHAT WE HANDLE
                    </p>
                    <p className="mt-2 text-sm leading-6 text-charcoal">
                      {currentDetail.weDo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-lg border border-gold/40 bg-white p-4">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-gold-hover"
                />
                <p className="text-sm text-navy">{currentDetail.tip}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Document Readiness Interactive Tabs */}
      <section className="border-t border-mist bg-ivory px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-site">
          <Reveal className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
              DOCUMENT CHECKLIST
            </p>
            <h2 className="mt-2 font-sans text-2xl font-bold text-navy sm:text-3xl">
              {copy.bringTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-charcoal/75 sm:text-base">
              Select a category below to see typical documents to keep ready
              before visiting or messaging us.
            </p>
          </Reveal>

          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {readinessTabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-mist bg-white text-navy hover:border-gold"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mx-auto max-w-4xl rounded-card border border-mist bg-white p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mist pb-4">
              <h3 className="flex items-center gap-2 font-sans text-xl font-bold text-navy">
                <FileText size={20} className="text-gold-hover" />
                {currentTab.label}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-navy">
                <Fingerprint size={14} className="text-gold-dark" />
                {currentTab.presence}
              </span>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentTab.docs.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 rounded-lg border border-mist/80 bg-ivory/50 p-3.5 text-sm text-charcoal"
                >
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-gold-hover"
                  />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-charcoal/70">
              General essentials across most services:{" "}
              {copy.bring.join(" · ")}.
            </p>
          </div>

          {/* Remote vs In-Office Comparison */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-mist bg-white p-6 shadow-card">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-gold-dark">
                <MessageCircle size={15} />
                CAN START VIA WHATSAPP / PHONE
              </span>
              <h3 className="mt-2 font-sans text-lg font-bold text-navy">
                Preliminary checks &amp; draft preparation
              </h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/80">
                Wherever digital submission is permitted, you can share document
                photos for preliminary checking, spelling verification, and
                affidavit or agreement drafting before visiting.
              </p>
            </div>
            <div className="rounded-card border border-mist bg-navy p-6 text-white shadow-card">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-gold">
                <Fingerprint size={15} />
                WHEN PERSONAL VISIT IS REQUIRED
              </span>
              <h3 className="mt-2 font-sans text-lg font-bold text-white">
                Biometrics, verification &amp; notary signing
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Certain services require your physical presence for biometric
                authentication, original document verification, or signing before
                the notary. We inform you clearly in advance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
