import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "المشاريع",
  description: "نماذج من مشاريع شركة الإخلاص في الحجر والرخام والجرانيت.",
};

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="المشاريع"
          title="أعمال حجرية برؤية معمارية"
          description="نماذج من واجهات ومداخل وأسطح وديكورات نفذت بعناية لتعكس الجودة والدقة والذوق الرفيع."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
