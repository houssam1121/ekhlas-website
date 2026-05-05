import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-[#014A43]/10 bg-white shadow-sm">
      <div className="marble-surface flex aspect-[4/3] items-center justify-center p-6 text-center text-sm font-bold text-[#00685C]">
        {project.image}
      </div>
      <div className="p-6">
        <p className="text-sm font-bold text-[#C14D14]">{project.location}</p>
        <h3 className="mt-2 text-xl font-extrabold text-[#014A43]">
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-[#2F6D68]">{project.description}</p>
      </div>
    </article>
  );
}
