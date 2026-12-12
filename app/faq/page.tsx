import type { Metadata } from "next";
import { FaqView } from "@/components/pages/faq-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${contact.name}`,
  description:
    "Answers to common questions about stamp papers, affidavits, rent agreements, Setu certificates, PAN, GST, 7/12 extracts and online applications in Chandrapur.",
};

export default function FaqPage() {
  return <FaqView />;
}
