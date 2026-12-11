import { achievements, type Achievement } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { CodeIcon, RocketIcon, TrophyIcon } from "./icons";

const iconMap: Record<Achievement["icon"], typeof TrophyIcon> = {
  trophy: TrophyIcon,
  code: CodeIcon,
  rocket: RocketIcon,
};

export default function Achievements() {
  return (
    <section className="container-px mt-28">
      <SectionHeader id="achievements" title="achievements" />

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {achievements.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <li
              key={item.text}
              className="flex items-start gap-4 border border-gray/40 p-5 transition-colors hover:border-accent/70"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-accent/60">
                <Icon className="h-5 w-5 text-accent" />
              </span>
              <p className="self-center text-sm text-gray">{item.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
