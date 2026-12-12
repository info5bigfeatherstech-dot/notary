import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCategoryView } from "@/components/pages/service-category-view";
import { contact, services } from "@/data/site";

export function generateStaticParams() {
  return services.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = services.find((c) => c.id === categoryId);
  if (!category) {
    return { title: `Services | ${contact.name}` };
  }
  return {
    title: `${category.name} | ${contact.name}`,
    description: `${category.description} Available at ${contact.name}, ${contact.city}.`,
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categoryId } = await params;
  const category = services.find((c) => c.id === categoryId);
  if (!category) {
    notFound();
  }
  return <ServiceCategoryView category={category} />;
}
