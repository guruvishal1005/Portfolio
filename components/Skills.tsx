import { skillGroups } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section className="container-px mt-28">
      <SectionHeader id="skills" title="skills" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="border border-gray/40 transition-colors hover:border-accent/70"
          >
            <h3 className="border-b border-gray/40 px-4 py-2 font-semibold text-white">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2 px-4 py-4">
              {group.items.map((item) => (
                <li key={item} className="chip text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
