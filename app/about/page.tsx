import type { Metadata } from "next";
import { AboutView } from "@/components/pages/about-view";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: `About Us | ${contact.name}`,
  description:
    "About Deshmukh Stamp and Setu Kendra near Collector Office, RTO Office Road, Chandrapur — reliable legal documentation, government certificates and online services.",
};

export default function AboutPage() {
  return <AboutView />;
}
