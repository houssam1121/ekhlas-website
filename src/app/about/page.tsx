import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "من نحن",
  description: "تعرف على شركة الإخلاص للحجر والرخام والجرانيت ورؤيتها.",
};

const values = [
  "الجودة والإتقان أساس كل عمل ناجح.",
  "المصداقية في اختيار الخامة وتوضيح التفاصيل.",
  "تشطيب دقيق يعكس جمال الحجر وفخامة الرخام.",
];

export default function AboutPage() {
  return (
    <>
      <section className="marble-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="من نحن"
            title="قوة الحجر وأصالة التنفيذ"
            description="شركة الإخلاص للجرانيت والحجر والرخام متخصصة في تلبيس الواجهات وتنفيذ أعمال الرخام والجرانيت وصناعة الديكورات المنزلية المنحوتة بتشطيب متقن."
          />
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold text-[#014A43]">قصتنا</h2>
            <p className="mt-5 leading-8 text-[#2F6D68]">
              نؤمن بأن الحجر ليس مجرد مادة بناء، بل عنصر يمنح المساحات حضوراً
              ثابتاً وشخصية لا تنسى. لذلك نعمل على تقديم حلول تجمع بين القوة
              والفخامة وجودة التنفيذ بما يلبي مختلف الاحتياجات المعمارية
              والديكورية.
            </p>
            <p className="mt-4 leading-8 text-[#2F6D68]">
              رؤيتنا أن تكون شركة الإخلاص اسماً موثوقاً في مجال الحجر والرخام
              والجرانيت من خلال أعمال تعكس الجودة والدقة والذوق الرفيع.
            </p>
          </div>
          <div className="rounded-lg border border-[#014A43]/10 bg-white p-6 shadow-sm">
            <h2 className="text-3xl font-extrabold text-[#014A43]">قيمنا</h2>
            <ul className="mt-6 space-y-4">
              {values.map((value) => (
                <li key={value} className="flex gap-3 leading-7 text-[#2F6D68]">
                  <span className="mt-2 h-2 w-2 flex-none rounded-full bg-[#FE6D00]" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
