type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-extrabold text-[#C14D14]">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-extrabold leading-tight text-[#014A43] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-8 text-[#2F6D68]">{description}</p>
      ) : null}
    </div>
  );
}
