import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EquipmentPage } from "@/components/equipment-page";
import { equipmentPages } from "@/lib/equipment-pages";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ range?: string | string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return equipmentPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = equipmentPages.find((page) => page.slug === slug);
  if (!content) notFound();

  return {
    title: content.title,
    description: content.description,
    alternates: { canonical: `/equipment/${content.slug}` },
  };
}

export default async function EquipmentDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const content = equipmentPages.find((page) => page.slug === slug);
  if (!content) notFound();

  const requestedRange = content.slug === "commercial-washers-dryers" ? (await searchParams).range : undefined;
  const selectedRange = requestedRange === "simpleclean" ? "simpleclean" : "electrolux";

  return <EquipmentPage content={content} selectedRange={selectedRange} />;
}
