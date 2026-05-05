import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { products } from "@/data/products";
import { projects } from "@/data/projects";

export default function Home() {
  const latestProducts = products.slice(0, 3);
  const selectedProjects = projects.slice(0, 3);

  return (
    <>
      <section className="marble-surface text-[#014A43]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-extrabold text-[#C14D14]">
              حجر ورخام وجرانيت بتشطيب معماري راق
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
              شركة الإخلاص لكافة أنواع الجرانيت والرخام والحجر
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#2F6D68]">
              متخصصون في تلبيس الواجهات بالحجر، وتنفيذ أعمال الرخام
              والجرانيت، وصناعة الديكورات المنزلية المنحوتة بحضور يجمع بين
              القوة والأصالة والفخامة العملية.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#014A43] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#00685C]"
              >
                تصفح الخدمات
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#014A43]/25 px-6 py-3 text-sm font-bold text-[#014A43] transition hover:bg-white/60"
              >
                اطلب عرض سعر
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-[#014A43]/10 bg-white/55 p-5 shadow-2xl">
            <div className="flex h-full min-h-80 flex-col items-center justify-between rounded-lg border border-[#014A43]/10 bg-[#fffaf4]/70 p-6 text-center">
              <Image
                src="/brand-lockup.png"
                alt="شعار شركة الإخلاص"
                width={330}
                height={315}
                className="h-auto max-w-full"
                priority
              />
              <div className="grid w-full grid-cols-3 gap-3 text-sm text-[#2F6D68]">
                <div className="rounded-lg bg-white/70 p-4">
                  <strong className="block text-2xl text-[#014A43]">60%</strong>
                  عمق وثقة
                </div>
                <div className="rounded-lg bg-white/70 p-4">
                  <strong className="block text-2xl text-[#014A43]">30%</strong>
                  حيوية
                </div>
                <div className="rounded-lg bg-white/70 p-4">
                  <strong className="block text-2xl text-[#C14D14]">10%</strong>
                  دفء نحاسي
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7eee4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="خدمات وخامات تحمل طابع الإخلاص"
            description="مجموعة من حلول الحجر والرخام والجرانيت التي نخصصها حسب طبيعة المساحة والمخطط."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="مشاريع مختارة"
            title="أعمال تعكس الجودة والدقة"
            description="نماذج لمشاريع واجهات ومداخل وأسطح وديكورات حجرية بتشطيب متقن."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#00685C] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold">هل لديك مساحة تحتاج إلى حجر يليق بها؟</h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#dcece9]">
              أرسل القياسات أو فكرة التصميم، وسنساعدك في اختيار الخامة والتشطيب المناسبين.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#014A43] transition hover:bg-[#fff4e8]"
          >
            تواصل معنا
          </Link>
        </div>
      </section>
    </>
  );
}
