import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductDetails from "@/components/pharmacy/ProductDetails";

import { medicines } from "@/data/medicines";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return medicines.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = medicines.find(
    (item) => item.slug === slug
  );

  return {
    title: product?.name || "Product Not Found",
    description: product?.description,
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = medicines.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}