import type { Metadata } from "next";
import { ContactView } from "@/components/pages/contact-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact & Enquire | ${contact.name}`,
  description:
    "Enquire or book a visit at Deshmukh Stamp and Setu Kendra near Collector Office, RTO Office Road, Chandrapur, Maharashtra.",
};

export default function ContactPage() {
  return <ContactView />;
}
