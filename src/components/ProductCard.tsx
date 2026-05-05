import Link from "next/link";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#014A43]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="marble-surface flex aspect-[4/3] items-center justify-center p-6 text-center text-sm font-bold text-[#00685C]">
        {product.image}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-[#00685C]/10 px-3 py-1 text-xs font-bold text-[#00685C]">
            {product.category}
          </span>
          <span className="text-sm font-bold text-[#C14D14]">
            {product.price}
          </span>
        </div>
        <h3 className="text-xl font-extrabold text-[#014A43]">{product.name}</h3>
        <p className="mt-3 flex-1 leading-7 text-[#2F6D68]">
          {product.description}
        </p>
        <Link
          href="/projects"
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#014A43] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#00685C]"
        >
          عرض التفاصيل
        </Link>
      </div>
    </article>
  );
}
