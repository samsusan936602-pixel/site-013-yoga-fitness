import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import { ProductDetailClient } from "./ProductDetailClient";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const product = products.find((p) => p.id === id);
    if (!product) return { title: "Product Not Found" };
    return {
      title: `${product.title} — Pranam`,
      description: product.description.slice(0, 160),
    };
  });
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const product = products.find((p) => p.id === id);
    if (!product) notFound();
    const related = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);
    return <ProductDetailClient product={product} related={related} />;
  });
}
