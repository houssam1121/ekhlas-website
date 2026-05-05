import Link from "next/link";
import Image from "next/image";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/projects", label: "المشاريع" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "التواصل" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#014A43]/10 bg-[#014A43] text-[#f7eee4]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-16 w-14 items-center justify-center overflow-hidden rounded-md bg-[#f6e6d6]">
              <Image
                src="/logo-mark.png"
                alt="شعار شركة الإخلاص"
                width={48}
                height={66}
                className="h-16 w-auto object-cover"
              />
            </span>
            <h2 className="text-xl font-extrabold text-white">شركة الإخلاص</h2>
          </div>
          <p className="mt-4 leading-7 text-[#dcece9]">
            متخصصون في تلبيس الواجهات بالحجر وتنفيذ أعمال الرخام والجرانيت
            والديكورات المنحوتة بتشطيب متقن وحضور معماري فاخر.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-white">روابط سريعة</h3>
          <ul className="mt-4 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-[#FE6D00]" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">معلومات التواصل</h3>
          <ul className="mt-4 space-y-3 text-[#dcece9]">
            <li>الهاتف: 0000 123 11 966+</li>
            <li>البريد: info@alekhlas-stone.com</li>
            <li>العنوان: حمص، سوريا</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-[#c9dedb]">
        جميع الحقوق محفوظة لشركة الإخلاص للحجر والرخام والجرانيت
      </div>
    </footer>
  );
}
