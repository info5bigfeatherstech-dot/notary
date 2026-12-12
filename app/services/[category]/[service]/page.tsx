import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/pages/service-detail-view";
import { contact, services } from "@/data/site";
import {
  findServiceBySlugs,
  getServiceDetail,
  slugifyService,
} from "@/data/service-details";

export function generateStaticParams() {
  return services.flatMap((cat) =>
    cat.items.map((item) => ({
      category: cat.id,
      service: slugifyService(item),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}): Promise<Metadata> {
  const { category: categoryId, service: serviceSlug } = await params;
  const match = findServiceBySlugs(categoryId, serviceSlug);
  if (!match) {
    return { title: `Services | ${contact.name}` };
  }
  const detail = getServiceDetail(match.category.name, match.item);
  return {
    title: `${match.item} | ${match.category.name} | ${contact.name}`,
    description: `${detail.summary} Available at ${contact.name}, ${contact.city}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; service: string }>;
}) {
  const { category: categoryId, service: serviceSlug } = await params;
  const match = findServiceBySlugs(categoryId, serviceSlug);
  if (!match) {
    notFound();
  }
  return <ServiceDetailView category={match.category} item={match.item} />;
}
