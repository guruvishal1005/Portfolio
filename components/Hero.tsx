import Image from "next/image";
import { profile } from "@/data/portfolio";
import { DotsGrid, OverlappingSquares } from "./Decorations";
import { DownloadIcon } from "./icons";
import TypedRoles from "./TypedRoles";

export default function Hero() {
  return (
    <section id="home" className="container-px scroll-mt-24 pt-28 lg:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        {/* Left: intro text */}
        <div>
          <p className="text-sm text-gray sm:text-base">
            <span className="text-accent">~$</span> whoami{" "}
            <span className="text-accent">&rarr;</span>{" "}
            <TypedRoles roles={profile.roles} />
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
            {profile.name} is a{" "}
            <span className="text-accent">{profile.heroLeadHighlight}</span>{" "}
            &amp;{" "}
            <span className="text-accent">{profile.heroLeadHighlight2}</span>
          </h1>
          <p className="mt-6 max-w-xl text-gray">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contacts" className="btn-outline">
              Contact me
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <DownloadIcon className="h-4 w-4" />
              Download resume
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              GitHub ~~&gt;
            </a>
          </div>
        </div>

        {/* Right: photo with decorations */}
        <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-md">
          <OverlappingSquares className="absolute -left-2 top-6 z-0 hidden h-24 w-24 sm:block" />
          <DotsGrid className="absolute -bottom-4 right-2 z-0 h-20 w-28" />

          <div className="relative z-10 overflow-hidden">
            <Image
              src="/profile-hero.webp"
              alt={`${profile.name} portrait`}
              width={682}
              height={1024}
              priority
              className="mx-auto h-auto w-full object-cover"
            />
          </div>

          <div className="relative z-10 mt-4 flex items-center gap-3 border border-gray/50 bg-bg px-4 py-2 text-sm">
            <span className="h-3 w-3 shrink-0 bg-accent" />
            <span className="text-gray">
              Currently working on{" "}
              <span className="font-semibold text-white">
                {profile.currentlyWorkingOn}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
