import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { SectionTitle } from "@/components/SectionTitle";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "المنتجات",
  description: "استعرض خدمات ومنتجات شركة الإخلاص للحجر والرخام والجرانيت.",
};

export default function ProductsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="المنتجات"
          title="حجر ورخام وجرانيت لكل مساحة"
          description="تصفح خدماتنا وخاماتنا، ويمكننا تخصيص القياسات والتشطيبات بحسب طبيعة المشروع والذوق المعماري."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
