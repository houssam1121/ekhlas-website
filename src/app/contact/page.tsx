import type { Metadata } from "next";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "التواصل",
  description: "تواصل مع شركة الإخلاص للحجر والرخام والجرانيت.",
};

export default function ContactPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionTitle
            eyebrow="التواصل"
            title="أرسل تفاصيل مشروعك"
            description="شاركنا نوع الحجر أو الرخام المطلوب، القياسات التقريبية، وصور الموقع إن وجدت. النموذج الحالي للعرض فقط ويمكن ربطه لاحقاً بخدمة إرسال."
          />
          <div className="marble-surface mt-8 rounded-lg p-6">
            <h2 className="text-xl font-extrabold text-[#014A43]">معلومات التواصل</h2>
            <ul className="mt-4 space-y-3 leading-7 text-[#2F6D68]">
              <li>الهاتف: 0000 123 11 966+</li>
              <li>البريد: info@alekhlas-stone.com</li>
              <li>العنوان: حمص، سوريا</li>
              <li>ساعات العمل: الأحد إلى الخميس، 9 صباحاً حتى 5 مساءً</li>
            </ul>
          </div>
        </div>

        <form className="rounded-lg border border-[#014A43]/10 bg-white p-6 shadow-sm">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-[#014A43]">الاسم</span>
              <input
                type="text"
                className="mt-2 h-12 w-full rounded-lg border border-[#014A43]/20 px-4 text-[#014A43] outline-none transition focus:border-[#00685C] focus:ring-2 focus:ring-[#13C2B6]/20"
                placeholder="اكتب اسمك"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-[#014A43]">رقم الهاتف</span>
              <input
                type="tel"
                className="mt-2 h-12 w-full rounded-lg border border-[#014A43]/20 px-4 text-[#014A43] outline-none transition focus:border-[#00685C] focus:ring-2 focus:ring-[#13C2B6]/20"
                placeholder="اكتب رقم الهاتف"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-bold text-[#014A43]">البريد الإلكتروني</span>
            <input
              type="email"
              className="mt-2 h-12 w-full rounded-lg border border-[#014A43]/20 px-4 text-[#014A43] outline-none transition focus:border-[#00685C] focus:ring-2 focus:ring-[#13C2B6]/20"
              placeholder="example@email.com"
            />
          </label>

          <label className="mt-5 block">
            <span className="text-sm font-bold text-[#014A43]">نوع الطلب</span>
            <select className="mt-2 h-12 w-full rounded-lg border border-[#014A43]/20 bg-white px-4 text-[#014A43] outline-none transition focus:border-[#00685C] focus:ring-2 focus:ring-[#13C2B6]/20">
              <option>استفسار عن حجر أو رخام</option>
              <option>طلب عرض سعر</option>
              <option>استشارة لمشروع</option>
              <option>طلب زيارة موقع</option>
            </select>
          </label>

          <label className="mt-5 block">
            <span className="text-sm font-bold text-[#014A43]">الرسالة</span>
            <textarea
              rows={6}
              className="mt-2 w-full rounded-lg border border-[#014A43]/20 px-4 py-3 text-[#014A43] outline-none transition focus:border-[#00685C] focus:ring-2 focus:ring-[#13C2B6]/20"
              placeholder="اكتب تفاصيل الخامة أو المساحة أو التصميم المطلوب"
            />
          </label>

          <button
            type="button"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#014A43] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#00685C] sm:w-auto"
          >
            إرسال الطلب
          </button>
        </form>
      </div>
    </section>
  );
}
