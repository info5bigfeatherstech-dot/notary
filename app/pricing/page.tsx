import type { Metadata } from "next";
import { PricingView } from "@/components/pages/pricing-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `Fees & Pricing | ${contact.name}`,
  description:
    "Transparent fee guidance for stamp papers, notary services, government Setu certificates, business registrations and land records at Deshmukh Stamp and Setu Kendra, Chandrapur.",
};

export default function PricingPage() {
  return <PricingView />;
}
