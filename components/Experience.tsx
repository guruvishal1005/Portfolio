import { experiences } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section className="container-px mt-28">
      <SectionHeader id="experience" title="experience" />

      <ol className="relative mt-10 space-y-10 border-l border-gray/30 pl-8 sm:pl-10">
        {experiences.map((exp) => (
          <li key={exp.role + exp.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(2rem+6px)] top-1.5 h-3 w-3 rotate-45 border border-accent bg-bg sm:-left-[calc(2.5rem+6px)]"
            />
            <article className="border border-gray/40 p-6 transition-colors hover:border-accent/70">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                {exp.period ? (
                  <span className="text-sm text-gray">{exp.period}</span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-accent">{exp.company}</p>
              <ul className="mt-4 space-y-2">
                {exp.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-gray">
                    <span aria-hidden="true" className="mt-1 text-accent">
                      ▹
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
