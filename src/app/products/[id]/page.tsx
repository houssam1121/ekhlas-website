import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return {
      title: "منتج غير موجود",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex rounded-lg px-3 py-2 text-sm font-bold text-[#00685C] transition hover:bg-[#00685C]/10"
        >
          العودة إلى المنتجات
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="marble-surface flex min-h-96 items-center justify-center rounded-lg border border-[#014A43]/10 p-8 text-center text-lg font-bold text-[#00685C]">
            {product.image}
          </div>
          <div>
            <p className="text-sm font-bold text-[#C14D14]">{product.category}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-[#014A43] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-xl font-bold text-[#C14D14]">
              {product.price}
            </p>
            <p className="mt-6 text-lg leading-8 text-[#2F6D68]">
              {product.description}
            </p>

            <div className="mt-8 rounded-lg border border-[#014A43]/10 bg-white p-6">
              <h2 className="text-2xl font-extrabold text-[#014A43]">
                تفاصيل المنتج
              </h2>
              <ul className="mt-5 space-y-3">
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-3 leading-7 text-[#2F6D68]">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[#FE6D00]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#014A43] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#00685C]"
              >
                طلب عرض سعر
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#014A43]/20 px-6 py-3 text-sm font-bold text-[#014A43] transition hover:bg-[#f7eee4]"
              >
                مشاهدة المشاريع
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
