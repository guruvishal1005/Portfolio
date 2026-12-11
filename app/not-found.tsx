import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/icons";
import { DotsGrid } from "@/components/Decorations";

export const metadata: Metadata = {
  title: "404 | Guru Vishal",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="container-px relative flex min-h-screen flex-col items-start justify-center"
    >
      <DotsGrid className="absolute right-10 top-24 hidden h-20 w-28 sm:block" />
      <Link href="/" className="flex items-center gap-2 font-bold text-white">
        <LogoMark className="h-5 w-5 text-accent" />
        Vishal
      </Link>
      <p className="mt-10 text-sm text-gray">
        <span className="text-accent">~$</span> cd {"<this page>"}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
        <span className="text-accent">404</span>: no such file or directory
      </h1>
      <p className="mt-4 max-w-md text-gray">
        The page you were looking for doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="btn-outline mt-8">
        Back to home
      </Link>
    </main>
  );
}
