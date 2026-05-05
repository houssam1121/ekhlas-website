export type Project = {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
};

export const projects: Project[] = [
  {
    id: "villa-facade",
    title: "واجهة فيلا بالحجر الطبيعي",
    location: "حمص",
    description:
      "تلبيس واجهة خارجية بالحجر مع إبراز المدخل الرئيسي بتفاصيل معمارية متناسقة.",
    image: "مساحة صورة واجهة فيلا",
  },
  {
    id: "marble-reception",
    title: "مدخل استقبال رخام",
    location: "دمشق",
    description:
      "تنفيذ أرضيات وجدران رخامية لمنطقة استقبال تجارية تجمع بين الهدوء والفخامة.",
    image: "مساحة صورة استقبال رخام",
  },
  {
    id: "granite-kitchen",
    title: "أسطح جرانيت لمطبخ سكني",
    location: "حماة",
    description:
      "قياس وقص وتركيب أسطح جرانيت بتشطيب متين مناسب للاستخدام اليومي المكثف.",
    image: "مساحة صورة مطبخ جرانيت",
  },
  {
    id: "carved-majlis",
    title: "ديكور حجري لمجلس",
    location: "طرطوس",
    description:
      "تنفيذ تكسية ومنحوتات حجرية داخلية تمنح المجلس طابعاً أصيلاً وحضوراً دافئاً.",
    image: "مساحة صورة مجلس حجري",
  },
];
