import type { Metadata } from "next";
import { ServicesView } from "@/components/pages/services-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `Services | ${contact.name}`,
  description:
    "Explore legal documentation, stamp papers, notary services, government Setu certificates, business registrations, RTO, passport, scholarship forms and 7/12 land records in Chandrapur.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
