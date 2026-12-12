import type { Metadata } from "next";
import { ProcessView } from "@/components/pages/process-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `Process & Document Checklist | ${contact.name}`,
  description:
    "Learn how documentation, Setu certificates, affidavits, business registrations and online applications work at Deshmukh Stamp and Setu Kendra, Chandrapur.",
};

export default function ProcessPage() {
  return <ProcessView />;
}
