import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "شركة الإخلاص للحجر والرخام والجرانيت",
    template: "%s | شركة الإخلاص",
  },
  description:
    "موقع عربي احترافي لشركة الإخلاص المتخصصة في الحجر والرخام والجرانيت وتلبيس الواجهات والديكورات الحجرية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full scroll-smooth">
      <body className="flex min-h-full flex-col bg-white text-slate-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
