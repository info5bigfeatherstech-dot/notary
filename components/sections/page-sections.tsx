"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  contact,
  faqCategories,
  faqs,
  images,
  pricing,
  serviceCommitments,
  serviceHighlights,
  services,
  siteContent,
  steps,
  type FaqCategory,
} from "@/data/site";
import { slugifyService } from "@/data/service-details";
import {
  bookingSchema,
  emptyBooking,
  type BookingFormData,
} from "@/lib/booking";
import { useBookingStore } from "@/store/booking";
import { useUIStore } from "@/store/ui";
import { Reveal } from "@/components/ui/reveal";

export const iconMap = {
  Scale,
  Landmark,
  Briefcase,
  Car,
  GraduationCap,
  MapPinned,
} as const;

export function photoUrl(id: string, width: number, height: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export function useCopy() {
  const language = useUIStore((state) => state.language);
  return siteContent[language];
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 items-center gap-2.5 sm:gap-3 ${inverse ? "text-white" : "text-navy"}`}
      aria-label={`${contact.name} — ${contact.subtitle}`}
    >
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold text-gold sm:h-11 sm:w-11"
        aria-hidden="true"
      >
        <Scale size={21} strokeWidth={1.6} />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-sans text-sm font-bold sm:text-base lg:text-lg">
          {contact.name}
        </span>
        <span
          className={`block truncate text-[11px] tracking-wide ${inverse ? "text-white/75" : "text-charcoal/70"}`}
        >
          {contact.city}
        </span>
      </span>
    </Link>
  );
}

export function TopBar() {
  const copy = useCopy();
  const language = useUIStore((state) => state.language);
  const setLanguage = useUIStore((state) => state.setLanguage);
  return (
    <div className="hidden bg-navy text-white/85 md:block">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-6 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {contact.phone && (
            <a
              className="inline-flex items-center gap-2 hover:text-gold"
              href={`tel:${contact.phone}`}
            >
              <Phone size={13} />
              {contact.phoneDisplay || contact.phone}
            </a>
          )}
          {contact.email && (
            <a
              className="inline-flex items-center gap-2 hover:text-gold"
              href={`mailto:${contact.email}`}
            >
              <Mail size={13} />
              {contact.emailDisplay || contact.email}
            </a>
          )}
          <span className="inline-flex items-center gap-2">
            <Clock3 size={13} />
            {copy.utility.hours}
          </span>
        </div>
        <div
          className="flex items-center gap-2"
          aria-label={copy.utility.language}
        >
          <button
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={`rounded px-1 py-0.5 ${language === "en" ? "text-gold" : "hover:text-white"}`}
          >
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button
            onClick={() => setLanguage("hi")}
            aria-pressed={language === "hi"}
            className={`rounded px-1 py-0.5 ${language === "hi" ? "text-gold" : "hover:text-white"}`}
          >
            हिं
          </button>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const copy = useCopy();
  const pathname = usePathname();
  const open = useUIStore((state) => state.mobileMenuOpen);
  const toggleMenu = useUIStore((state) => state.toggleMobileMenu);
  const setMenu = useUIStore((state) => state.setMobileMenuOpen);
  const language = useUIStore((state) => state.language);
  const setLanguage = useUIStore((state) => state.setLanguage);

  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string>(
    services[0].id,
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCatId, setMobileCatId] = useState<string | null>(null);

  const activeDropdownCategory =
    services.find((c) => c.id === hoveredCategoryId) ?? services[0];

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, servicesOpen, setMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Brand />
        <nav
          className="hidden items-center gap-4 lg:flex xl:gap-6"
          aria-label="Main navigation"
        >
          {copy.nav.map(([label, href]) => {
            const isServices = href === "/services";
            const active = isServices
              ? pathname.startsWith("/services")
              : pathname === href;

            if (isServices) {
              return (
                <div
                  key={href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative whitespace-nowrap py-1 text-sm font-medium transition hover:text-gold-hover ${
                        active
                          ? "font-semibold text-gold-dark after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold"
                          : "text-navy"
                      }`}
                    >
                      {label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle services menu"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className="grid h-6 w-5 place-items-center rounded text-navy/70 transition hover:text-gold-hover"
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-150 ${
                          servicesOpen ? "rotate-180 text-gold-hover" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full z-50 pt-2"
                      >
                        <div className="grid w-[620px] grid-cols-[275px_1fr] overflow-hidden rounded-card border border-mist bg-white shadow-xl">
                          {/* Left: Main Categories */}
                          <div className="border-r border-mist bg-ivory/60 p-2">
                            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-charcoal/55">
                              Service Categories
                            </p>
                            <ul className="space-y-0.5">
                              {services.map((cat) => {
                                const Icon = iconMap[cat.icon];
                                const isFocused =
                                  activeDropdownCategory.id === cat.id;
                                return (
                                  <li key={cat.id}>
                                    <Link
                                      href={`/services/${cat.id}`}
                                      onMouseEnter={() =>
                                        setHoveredCategoryId(cat.id)
                                      }
                                      onFocus={() =>
                                        setHoveredCategoryId(cat.id)
                                      }
                                      onClick={() => setServicesOpen(false)}
                                      className={`flex items-center justify-between gap-2 rounded-md px-3 py-2 text-xs font-medium transition ${
                                        isFocused
                                          ? "bg-navy font-semibold text-white"
                                          : "text-navy hover:bg-white"
                                      }`}
                                    >
                                      <span className="flex min-w-0 items-center gap-2.5">
                                        <Icon
                                          size={15}
                                          className={
                                            isFocused
                                              ? "shrink-0 text-gold"
                                              : "shrink-0 text-gold-dark"
                                          }
                                        />
                                        <span className="truncate">
                                          {cat.name}
                                        </span>
                                      </span>
                                      <ChevronRight
                                        size={14}
                                        className={
                                          isFocused
                                            ? "shrink-0 text-gold"
                                            : "shrink-0 text-charcoal/40"
                                        }
                                      />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                            <div className="mt-2 border-t border-mist pt-2">
                              <Link
                                href="/services"
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between rounded-md px-3 py-2 text-xs font-bold text-navy hover:bg-white hover:text-gold-hover"
                              >
                                All Services Overview
                                <ArrowRight size={13} />
                              </Link>
                            </div>
                          </div>

                          {/* Right: Sub-categories for hovered category */}
                          <div className="p-4">
                            <div className="flex items-center justify-between border-b border-mist pb-2.5">
                              <p className="text-xs font-bold text-navy">
                                {activeDropdownCategory.name}
                              </p>
                              <Link
                                href={`/services/${activeDropdownCategory.id}`}
                                onClick={() => setServicesOpen(false)}
                                className="text-[11px] font-bold text-gold-dark hover:underline"
                              >
                                View all
                              </Link>
                            </div>
                            <ul className="mt-3 grid grid-cols-1 gap-1">
                              {activeDropdownCategory.items.map((item) => (
                                <li key={item}>
                                  <Link
                                    href={`/services/${activeDropdownCategory.id}/${slugifyService(item)}`}
                                    onClick={() => setServicesOpen(false)}
                                    className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium text-charcoal transition hover:bg-ivory hover:text-navy"
                                  >
                                    <span>{item}</span>
                                    <ArrowRight
                                      size={12}
                                      className="text-gold-hover opacity-70"
                                    />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition hover:text-gold-hover ${
                  active
                    ? "font-semibold text-gold-dark after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold"
                    : "text-navy"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-md bg-gold px-4 py-2 text-sm font-bold text-navy transition hover:bg-gold-hover"
          >
            {copy.book}
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-mist text-navy lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={toggleMenu}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Close navigation menu"
              className="fixed inset-0 z-40 cursor-default bg-navy/45 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,380px)] flex-col gap-2 overflow-y-auto overscroll-contain bg-ivory p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:p-6 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.24 }}
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <Brand />
                <button
                  className="grid h-11 w-11 shrink-0 place-items-center rounded border border-mist text-navy"
                  aria-label="Close menu"
                  onClick={() => setMenu(false)}
                >
                  <X />
                </button>
              </div>
              {copy.nav.map(([label, href]) => {
                const isServices = href === "/services";
                const active = isServices
                  ? pathname.startsWith("/services")
                  : pathname === href;

                if (isServices) {
                  return (
                    <div key={href} className="space-y-1">
                      <div className="flex items-center justify-between rounded px-3 py-2 hover:bg-white">
                        <Link
                          href={href}
                          onClick={() => setMenu(false)}
                          className={`font-medium ${
                            active ? "font-semibold text-gold-dark" : "text-navy"
                          }`}
                        >
                          {label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle services categories"
                          aria-expanded={mobileServicesOpen}
                          onClick={() =>
                            setMobileServicesOpen((prev) => !prev)
                          }
                          className="grid h-8 w-8 place-items-center rounded text-navy"
                        >
                          <ChevronDown
                            size={17}
                            className={`transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {mobileServicesOpen && (
                        <div className="ml-3 space-y-1 border-l-2 border-gold/50 pl-3">
                          {services.map((cat) => {
                            const catOpen = mobileCatId === cat.id;
                            return (
                              <div key={cat.id} className="space-y-1">
                                <div className="flex items-center justify-between">
                                  <Link
                                    href={`/services/${cat.id}`}
                                    onClick={() => setMenu(false)}
                                    className="py-1.5 text-xs font-semibold text-navy hover:text-gold-hover"
                                  >
                                    {cat.name}
                                  </Link>
                                  <button
                                    type="button"
                                    aria-label={`Expand ${cat.name}`}
                                    aria-expanded={catOpen}
                                    onClick={() =>
                                      setMobileCatId(catOpen ? null : cat.id)
                                    }
                                    className="grid h-7 w-7 shrink-0 place-items-center text-navy/70"
                                  >
                                    <ChevronDown
                                      size={14}
                                      className={`transition-transform ${
                                        catOpen ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                </div>
                                {catOpen && (
                                  <ul className="space-y-1 pb-1.5 pl-2">
                                    {cat.items.map((item) => (
                                      <li key={item}>
                                        <Link
                                          href={`/services/${cat.id}/${slugifyService(item)}`}
                                          onClick={() => setMenu(false)}
                                          className="block py-1 text-xs text-charcoal/80 hover:text-navy"
                                        >
                                          • {item}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={href}
                    onClick={() => setMenu(false)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded px-3 py-3 font-medium transition ${
                      active
                        ? "bg-gold/15 font-semibold text-navy"
                        : "text-navy hover:bg-white"
                    }`}
                    href={href}
                  >
                    {label}
                  </Link>
                );
              })}
              <div className="mt-4 flex gap-3 border-t border-mist pt-4 text-sm">
                <button
                  onClick={() => setLanguage("en")}
                  aria-pressed={language === "en"}
                  className="px-2 py-2 text-navy aria-pressed:text-gold-hover"
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("hi")}
                  aria-pressed={language === "hi"}
                  className="px-2 py-2 text-navy aria-pressed:text-gold-hover"
                >
                  हिं
                </button>
              </div>
              <Link
                onClick={() => setMenu(false)}
                href="/contact"
                className="mt-2 rounded-md bg-gold px-4 py-3 text-center font-bold text-navy"
              >
                {copy.book}
              </Link>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const copy = useCopy();
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="overflow-hidden bg-deepNavy text-white">
      <div className="mx-auto grid max-w-site items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:py-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
        >
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-gold sm:mb-5">
            {copy.heroEyebrow}
          </p>
          <h1 className="max-w-3xl font-sans text-[clamp(1.85rem,4.5vw,2.875rem)] font-bold leading-[1.14] capitalize">
            {copy.heroTitle}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:mt-6 sm:text-base">
            {copy.heroSub}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-gold px-4 py-3 text-sm font-bold text-navy transition hover:bg-gold-hover sm:px-5 sm:text-base"
            >
              {copy.book}
              <ArrowRight size={17} />
            </a>
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/55 px-4 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold sm:px-5 sm:text-base"
              >
                <Phone size={17} />
                {copy.callNow}
              </a>
            )}
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                aria-label="Contact us on WhatsApp"
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/55 px-4 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold sm:text-base"
              >
                <MessageCircle size={18} />
                <span className="sr-only sm:not-sr-only">WhatsApp</span>
              </a>
            )}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-white/80 sm:mt-9 sm:gap-x-6 sm:gap-y-3 sm:text-sm">
            {copy.trustChips.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-2">
                <BadgeCheck size={17} className="shrink-0 text-gold" />
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>
        <Reveal className="relative mx-auto w-full max-w-[290px] pb-5 sm:max-w-[360px] lg:max-w-[410px] lg:pb-0">
          <div
            className="absolute -inset-3 rounded-full border border-gold/35 sm:-inset-4"
            aria-hidden="true"
          />
          <Image
            src={photoUrl(images.hero, 900, 900)}
            width={900}
            height={900}
            priority
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 360px, 410px"
            alt="Law books and scales of justice in a professional legal setting"
            className="relative aspect-square w-full rounded-full border-[8px] border-white/5 object-cover shadow-2xl sm:border-[10px]"
          />
          <div className="absolute -bottom-1 left-1/2 w-[92%] -translate-x-1/2 rounded-md border border-gold/40 bg-navy px-3 py-2.5 text-center shadow-lg sm:-bottom-3 sm:w-[90%] sm:px-4 sm:py-3">
            <span className="block font-sans text-sm font-bold text-white sm:text-lg">
              {contact.name}
            </span>
            <span className="block text-[10px] tracking-wider text-gold sm:text-[11px]">
              LEGAL DOCUMENTATION & SETU KENDRA
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const copy = useCopy();
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-b border-mist bg-white"
    >
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 sm:py-11">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.trustEyebrow}
          </p>
          <h2
            id="trust-heading"
            className="mt-2 font-sans text-xl font-bold text-navy sm:text-2xl"
          >
            {copy.trustTitle}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {serviceHighlights.map((item) => (
            <div key={item.title} className="text-center">
              <p className="font-sans text-base font-bold text-navy sm:text-lg lg:text-xl">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-charcoal/75 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const copy = useCopy();
  const setService = useBookingStore((state) => state.setService);
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-ivory px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-site">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.servicesEyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold leading-tight text-navy capitalize"
          >
            {copy.servicesTitle}
          </h2>
          <p className="mt-4 text-sm text-charcoal/80 sm:text-base">
            {copy.servicesIntro}
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal key={category.id} delay={index * 0.04}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border border-mist bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative">
                    <Image
                      src={photoUrl(category.image, 640, 320)}
                      width={640}
                      height={320}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt=""
                      className="aspect-[2/1] w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-xs font-bold tracking-wider text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy text-gold">
                        <Icon size={22} strokeWidth={1.7} />
                      </span>
                      <h3 className="font-sans text-lg font-bold leading-snug text-navy">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-sm leading-6 text-charcoal/75">
                      {category.description}
                    </p>
                    <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
                      {category.items.map((item) => (
                        <li key={item}>
                          <Link
                            href="/contact"
                            onClick={() => setService(item)}
                            className="inline-flex items-center gap-1.5 rounded-md border border-mist bg-ivory/80 px-2.5 py-1 text-xs font-medium text-navy transition hover:border-gold hover:bg-gold/15"
                          >
                            <Check
                              size={12}
                              className="shrink-0 text-gold-hover"
                            />
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      onClick={() => setService(category.name)}
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-navy underline decoration-gold underline-offset-4 hover:text-gold-hover"
                    >
                      Enquire for this category <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const copy = useCopy();
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-site">
        <Reveal className="mb-10 text-center sm:mb-12">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.processEyebrow}
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold text-navy"
          >
            {copy.processTitle}
          </h2>
        </Reveal>
        <div className="grid gap-7 pl-4 sm:grid-cols-2 sm:pl-0 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <article className="relative border-l border-gold pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5">
                <span className="absolute -left-[17px] top-0 grid h-8 w-8 place-items-center rounded-full bg-gold font-sans font-bold text-navy lg:-top-4 lg:left-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="pt-1 font-sans text-lg font-bold text-navy capitalize lg:pt-4">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/75">
                  {step.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 grid overflow-hidden rounded-card border border-mist bg-ivory shadow-card md:grid-cols-[.8fr_1.2fr]">
          <div className="relative min-h-56 md:min-h-full">
            <Image
              src={photoUrl(images.process, 800, 700)}
              width={800}
              height={700}
              sizes="(max-width: 768px) 100vw, 40vw"
              alt="A professional reviewing and signing paperwork"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex-1">
                <h3 className="font-sans text-xl font-bold text-navy">
                  {copy.bringTitle}
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {copy.bring.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-charcoal"
                    >
                      <Check
                        size={17}
                        className="mt-1 shrink-0 text-gold-hover"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <ShieldCheck
                className="hidden text-gold sm:block"
                size={40}
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutSection() {
  const copy = useCopy();
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-ivory px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-site items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <Reveal className="relative mx-auto w-full max-w-xs pb-6 sm:max-w-sm lg:pb-0">
          <Image
            src={photoUrl(images.notaryPortrait, 720, 880)}
            width={720}
            height={880}
            sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 384px"
            alt="Legal professional in an office"
            className="aspect-[4/5] w-full rounded-card object-cover shadow-card"
          />
          {contact.registration && (
            <div className="absolute bottom-0 right-2 flex items-center gap-3 rounded-card border border-mist bg-white p-3 shadow-card sm:-bottom-5 sm:-right-4 sm:p-4">
              <Award className="shrink-0 text-gold-hover" size={28} />
              <div>
                <p className="text-xs text-charcoal/65">Registration</p>
                <p className="text-sm font-semibold text-navy sm:text-base">
                  {contact.registration}
                </p>
              </div>
            </div>
          )}
        </Reveal>
        <Reveal>
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.aboutEyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold leading-tight text-navy"
          >
            {copy.aboutTitle}
          </h2>
          <p className="mt-5 text-sm leading-7 text-charcoal/80 sm:text-base">
            {copy.aboutBody}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {copy.practiceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 text-sm text-navy"
              >
                <Check size={16} className="shrink-0 text-gold-hover" />
                {area}
              </div>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-gold pl-4 font-sans text-lg italic leading-relaxed text-navy sm:pl-5 sm:text-xl">
            {copy.aboutQuote}
          </blockquote>
          <p className="mt-4 text-sm font-semibold text-navy">
            {contact.name}{" "}
            <span className="font-normal text-charcoal/70">
              · {contact.city}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function PricingSection() {
  const copy = useCopy();
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.pricingEyebrow}
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold text-navy capitalize"
          >
            {copy.pricingTitle}
          </h2>
          <p className="mt-4 text-sm text-charcoal/75 sm:text-base">
            {copy.pricingIntro}
          </p>
        </Reveal>
        <Reveal>
          <div className="relative mb-6 h-40 overflow-hidden rounded-card sm:h-52">
            <Image
              src={photoUrl(images.pricing, 1400, 500)}
              width={1400}
              height={500}
              sizes="(max-width: 896px) 100vw, 896px"
              alt="Law books and documents arranged on a desk"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/45 to-transparent" />
            <p className="absolute bottom-4 left-4 right-4 max-w-sm font-sans text-lg font-bold text-white sm:bottom-5 sm:left-7 sm:right-auto sm:text-2xl">
              Clear, upfront information before you book.
            </p>
          </div>
          <div className="space-y-3 sm:hidden">
            {pricing.map((row) => (
              <div
                key={row.service}
                className="rounded-card border border-mist bg-ivory/60 p-4 shadow-card"
              >
                <p className="font-semibold text-navy">{row.service}</p>
                <dl className="mt-2 space-y-1 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-charcoal/70">{copy.feeTable[1]}</dt>
                    <dd className="text-right font-medium text-charcoal">
                      {row.fee}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-charcoal/70">{copy.feeTable[2]}</dt>
                    <dd className="text-right text-charcoal">{row.optional}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <div className="hidden overflow-x-auto rounded-card border border-mist shadow-card sm:block">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  {copy.feeTable.map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-5 py-4 font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-mist bg-white">
                {pricing.map((row) => (
                  <tr key={row.service} className="even:bg-ivory/70">
                    <th scope="row" className="px-5 py-4 font-medium text-navy">
                      {row.service}
                    </th>
                    <td className="px-5 py-4 text-charcoal">{row.fee}</td>
                    <td className="px-5 py-4 text-charcoal">{row.optional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-charcoal/75">
            <Scale className="mt-1 shrink-0 text-gold-hover" size={16} />
            {copy.feesNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-ivory px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-site">
        <Reveal className="mb-8 text-center sm:mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-gold-hover">
              OUR APPROACH
            </p>
            <h2
              id="reviews-heading"
              className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold text-navy"
            >
              A clear, careful experience
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {serviceCommitments.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="h-full rounded-card border border-mist bg-white p-6 shadow-card">
                <h3 className="font-sans text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/80">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const copy = useCopy();
  const activeId = useUIStore((state) => state.activeFaqId);
  const setActiveId = useUIStore((state) => state.setActiveFaqId);
  const [selectedCategory, setSelectedCategory] = useState<"All" | FaqCategory>(
    "All",
  );
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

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

  const isDefaultView = selectedCategory === "All" && query.trim() === "";
  const visibleFaqs =
    isDefaultView && !showAll ? filteredFaqs.slice(0, 10) : filteredFaqs;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-8 text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.faqEyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold text-navy"
          >
            {copy.faqTitle}
          </h2>
          <p className="mt-3 text-sm text-charcoal/75">{copy.faqIntro}</p>
        </Reveal>

        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/50"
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
              className="w-full rounded-md border border-mist bg-ivory/60 py-2.5 pl-10 pr-4 text-base text-charcoal placeholder:text-charcoal/50 focus:border-gold focus:bg-white focus:outline-none sm:text-sm"
            />
          </div>
          <div
            className="flex flex-wrap gap-2"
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${active ? "bg-navy text-gold" : "border border-mist bg-ivory text-navy hover:border-gold"}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-mist border-y border-mist">
          {visibleFaqs.length === 0 ? (
            <p className="py-8 text-center text-sm text-charcoal/70">
              No matching questions found. Please try a different keyword or
              contact us directly.
            </p>
          ) : (
            visibleFaqs.map((faq) => {
              const expanded = activeId === faq.originalIndex;
              const panelId = `faq-answer-${faq.originalIndex}`;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      id={`faq-question-${faq.originalIndex}`}
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() =>
                        setActiveId(expanded ? null : faq.originalIndex)
                      }
                      className="flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left text-sm font-semibold text-navy hover:text-gold-hover sm:gap-4 sm:text-base"
                    >
                      <span>
                        <span className="mr-2 text-xs font-bold text-gold-dark">
                          {String(faq.originalIndex + 1).padStart(2, "0")}.
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={19}
                        className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={`faq-question-${faq.originalIndex}`}
                    hidden={!expanded}
                    className="pb-5 pr-2 text-sm leading-7 text-charcoal/80 sm:pr-8"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {isDefaultView && filteredFaqs.length > 10 && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-md border border-navy px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              {showAll
                ? "Show fewer FAQs"
                : `Show all ${filteredFaqs.length} FAQs`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FieldError({ children }: { children?: string }) {
  return children ? (
    <p className="mt-1 text-sm text-red-800" role="alert">
      {children}
    </p>
  ) : null;
}

export function BookingForm() {
  const copy = useCopy();
  const formData = useBookingStore((state) => state.formData);
  const status = useBookingStore((state) => state.status);
  const storeError = useBookingStore((state) => state.errorMessage);
  const submit = useBookingStore((state) => state.submit);
  const reset = useBookingStore((state) => state.reset);
  const setFormData = useBookingStore((state) => state.setFormData);
  const {
    register,
    handleSubmit,
    subscribe,
    control,
    setValue,
    reset: resetForm,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: emptyBooking,
    mode: "onBlur",
  });
  const formService = useWatch({ control, name: "service" });
  useEffect(() => {
    void useBookingStore.persist.rehydrate().then(() => {
      resetForm(useBookingStore.getState().formData);
    });
  }, [resetForm]);

  useEffect(() => {
    // Keep service-card shortcuts reflected in the form without resetting fields being typed.
    if (formData.service !== formService) {
      setValue("service", formData.service, { shouldValidate: true });
    }
  }, [formData.service, formService, setValue]);

  useEffect(() => {
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        setFormData(values);
      },
    });
    return unsubscribe;
  }, [setFormData, subscribe]);

  const onSubmit = async (data: BookingFormData) => {
    setFormData(data);
    await submit();
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-card border border-gold/60 bg-white p-7 text-center shadow-card"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gold/20 text-navy">
          <Check size={24} />
        </span>
        <h3 className="mt-4 font-sans text-xl font-bold text-navy">
          {copy.form.successTitle}
        </h3>
        <p className="mt-2 text-sm text-charcoal/80">{copy.form.successBody}</p>
        <button
          onClick={() => {
            reset();
            resetForm(emptyBooking);
          }}
          className="mt-5 rounded-md border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
        >
          Request another appointment
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1 min-h-11 w-full rounded-md border border-mist bg-white px-3 py-2.5 text-base text-charcoal placeholder:text-charcoal/45 sm:text-sm";
  const labelClass = "block text-sm font-semibold text-navy";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          {copy.form.name}
          <input
            {...register("name")}
            autoComplete="name"
            className={inputClass}
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError>{errors.name?.message}</FieldError>
        </label>
        <label className={labelClass}>
          {copy.form.phone}
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            className={inputClass}
            aria-invalid={Boolean(errors.phone)}
          />
          <FieldError>{errors.phone?.message}</FieldError>
        </label>
        <label className={labelClass}>
          {copy.form.email}
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError>{errors.email?.message}</FieldError>
        </label>
        <label className={labelClass}>
          {copy.form.service}
          <select
            {...register("service")}
            className={inputClass}
            aria-invalid={Boolean(errors.service)}
          >
            <option value="">{copy.form.chooseService}</option>
            {services.map((category) => (
              <optgroup key={category.id} label={category.name}>
                {category.items.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
                <option value={category.name}>General — {category.name}</option>
              </optgroup>
            ))}
          </select>
          <FieldError>{errors.service?.message}</FieldError>
        </label>
        <label className={labelClass}>
          {copy.form.date}
          <input
            {...register("date")}
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            className={inputClass}
            aria-invalid={Boolean(errors.date)}
          />
          <FieldError>{errors.date?.message}</FieldError>
        </label>
        <label className={labelClass}>
          {copy.form.time}
          <select
            {...register("time")}
            className={inputClass}
            aria-invalid={Boolean(errors.time)}
          >
            <option value="">{copy.form.chooseTime}</option>
            {copy.form.times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          <FieldError>{errors.time?.message}</FieldError>
        </label>
      </div>
      <label className={labelClass}>
        {copy.form.message}
        <textarea
          {...register("message")}
          rows={3}
          className={inputClass}
          aria-invalid={Boolean(errors.message)}
        />
        <FieldError>{errors.message?.message}</FieldError>
      </label>
      <div>
        <label className="flex items-start gap-3 text-sm text-charcoal">
          <input
            {...register("consent")}
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 accent-navy sm:mt-1 sm:h-4 sm:w-4"
            aria-invalid={Boolean(errors.consent)}
          />
          <span>{copy.form.consent}</span>
        </label>
        <FieldError>{errors.consent?.message}</FieldError>
      </div>
      {status === "error" && (
        <p
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-900"
        >
          {storeError || copy.form.error}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting || status === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 font-bold text-navy transition hover:bg-gold-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting || status === "loading"
          ? copy.form.submitting
          : copy.form.submit}
        <ArrowRight size={17} />
      </button>
      <p className="text-xs text-charcoal/65">
        Your appointment details are used only to respond to this request.
        Drafts are stored on this device.
      </p>
    </form>
  );
}

export function ContactSection() {
  const copy = useCopy();
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-ivory px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-site">
        <Reveal className="mb-8 max-w-2xl sm:mb-10">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-dark">
            {copy.contactEyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-sans text-[clamp(1.6rem,3vw,2.75rem)] font-bold text-navy"
          >
            {copy.contactTitle}
          </h2>
          <p className="mt-4 text-sm text-charcoal/75 sm:text-base">
            {copy.contactIntro}
          </p>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-7">
          <Reveal className="rounded-card border border-mist bg-white p-4 shadow-card sm:p-8">
            <BookingForm />
          </Reveal>
          <Reveal className="space-y-5">
            <div className="rounded-card border border-mist bg-white p-5 shadow-card sm:p-6">
              <h3 className="font-sans text-xl font-bold text-navy">
                {copy.contactDetails}
              </h3>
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
                  className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-deepNavy"
                >
                  <MessageCircle size={17} />
                  {copy.whatsapp}
                </a>
              )}
            </div>
            <div className="relative h-40 overflow-hidden rounded-card border border-mist shadow-card">
              <Image
                src={photoUrl(images.office, 1000, 420)}
                width={1000}
                height={420}
                sizes="(max-width: 1024px) 100vw, 40vw"
                alt="A bright, professional office reception area"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Disclosures() {
  const copy = useCopy();
  return (
    <section
      aria-labelledby="disclosures-heading"
      className="bg-ivory px-4 pb-10 sm:px-6 sm:pb-12"
    >
      <div className="mx-auto max-w-site border-t border-gold/60 pt-8">
        <h2
          id="disclosures-heading"
          className="font-sans text-lg font-bold text-navy"
        >
          {copy.disclosuresTitle}
        </h2>
        <ul className="mt-3 grid gap-2 text-xs leading-5 text-charcoal/75 sm:grid-cols-2">
          {copy.disclosures.map((notice) => (
            <li key={notice} className="flex gap-2">
              <span className="text-gold-hover" aria-hidden="true">
                •
              </span>
              {notice}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const copy = useCopy();
  return (
    <footer className="bg-deepNavy px-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-10 text-white sm:px-6 sm:pb-12 sm:pt-12">
      <div className="mx-auto grid max-w-site gap-8 sm:grid-cols-2 sm:gap-9 lg:grid-cols-[1.3fr_.7fr_1fr]">
        <div>
          <Brand inverse />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            {copy.footerText}
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-white">{copy.quickLinks}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/70">
            {copy.nav.map(([label, href]) => (
              <li key={href}>
                <Link className="hover:text-gold" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-white">{copy.contactDetails}</h2>
          <address className="mt-3 space-y-2 text-sm not-italic text-white/70">
            {contact.address && <p>{contact.address}</p>}
            {contact.phone && (
              <p>
                <a className="hover:text-gold" href={`tel:${contact.phone}`}>
                  {contact.phoneDisplay || contact.phone}
                </a>
              </p>
            )}
            {contact.email && (
              <p>
                <a
                  className="break-words hover:text-gold"
                  href={`mailto:${contact.email}`}
                >
                  {contact.emailDisplay || contact.email}
                </a>
              </p>
            )}
          </address>
          <div className="mt-4 flex gap-4 text-xs text-white/70">
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-gold"
            >
              {copy.privacy}
            </Link>
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-gold"
            >
              {copy.terms}
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-site border-t border-white/15 pt-5 text-xs text-white/60">
        © {new Date().getFullYear()} {contact.name}. All rights reserved.
      </div>
      <div className="mx-auto mt-8 max-w-site overflow-hidden rounded-card border border-white/15">
        <Image
          src={photoUrl(images.footer, 1600, 260)}
          width={1600}
          height={260}
          sizes="100vw"
          alt="Close-up of legal books and a document"
          className="h-24 w-full object-cover opacity-60 sm:h-32"
        />
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const copy = useCopy();
  return (
    <>
      {contact.whatsapp && (
        <a
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-30 grid h-12 w-12 place-items-center rounded-full border border-white/70 bg-navy text-gold shadow-lg transition hover:scale-105 hover:bg-deepNavy sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        >
          <MessageCircle size={23} />
        </a>
      )}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-mist bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_15px_rgba(11,31,58,0.08)] sm:hidden">
        {contact.phone ? (
          <a
            href={`tel:${contact.phone}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md font-bold text-navy"
          >
            <Phone size={17} />
            {copy.mobileCall}
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md font-bold text-navy"
          >
            <Phone size={17} />
            {copy.contactDetails}
          </Link>
        )}
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gold font-bold text-navy"
        >
          <ArrowDown size={17} />
          {copy.mobileBook}
        </Link>
      </div>
    </>
  );
}

export function NotaryStructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: contact.name,
    description:
      "Deshmukh Stamp and Setu Kendra in Chandrapur, Maharashtra — legal documentation, stamp papers, notary services, government certificates, business registrations, land records and online solutions.",
    ...(contact.canonicalUrl ? { url: contact.canonicalUrl } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.city ? { areaServed: contact.city } : {}),
    ...(contact.city && contact.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address,
            addressCountry: "IN",
          },
        }
      : {}),
    openingHours: ["Mo-Sa 09:30-18:00"],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPage).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
