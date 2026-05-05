import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/projects", label: "المشاريع" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "التواصل" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#014A43]/10 bg-[#fffaf4]/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"
        aria-label="التنقل الرئيسي"
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-14 w-12 items-center justify-center overflow-hidden rounded-md bg-[#f6e6d6]">
            <Image
              src="/logo-mark.png"
              alt="شعار شركة الإخلاص"
              width={42}
              height={58}
              className="h-14 w-auto object-cover"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block text-xl font-extrabold text-[#014A43]">
              شركة الإخلاص
            </span>
            <span className="block text-xs font-bold text-[#00685C]">
              للجرانيت والرخام والحجر
            </span>
          </span>
        </Link>
        <div className="flex flex-wrap gap-2 text-sm font-bold text-[#014A43]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 transition hover:bg-[#00685C]/10 hover:text-[#C14D14]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
