import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { bombessProject } from "../../data/bombess";

export const metadata: Metadata = {
  title: `${bombessProject.title} | Escape Mode`,
  description: bombessProject.description,
};

export default function BombessBeautyPage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#f3e8e4] text-[#352722]">
      <header className="border-b border-[#352722]/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide text-[#352722] transition-colors hover:text-[#a35f68]"
          >
            Escape Mode
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#594842] transition-colors hover:text-[#a35f68]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Selected Works
          </Link>
        </nav>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.75fr)] lg:gap-16">
          <div className="lg:sticky lg:top-10">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#a35f68]">
              {bombessProject.detailCategory}
              <span className="px-2 text-[#a35f68]/50">/</span>
              {bombessProject.projectType}
            </p>
            <h1 className="max-w-3xl font-serif text-5xl font-normal leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              BOMBESS
              <span className="mt-2 block text-2xl italic tracking-normal text-[#91656a] sm:text-3xl">
                <span aria-hidden="true">— </span>
                Beauty in Every Swipe
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-[#594842] sm:text-lg sm:leading-8">
              {bombessProject.description} {bombessProject.overview}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#352722]/15 py-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[#8b756f]">Project type</dt>
                <dd className="mt-1 font-medium">{bombessProject.projectType}</dd>
              </div>
              <div>
                <dt className="text-[#8b756f]">My role</dt>
                <dd className="mt-1 font-medium">{bombessProject.role}</dd>
              </div>
              <div>
                <dt className="text-[#8b756f]">Platform</dt>
                <dd className="mt-1 font-medium">{bombessProject.platform}</dd>
              </div>
              <div>
                <dt className="text-[#8b756f]">Duration</dt>
                <dd className="mt-1 font-medium">{bombessProject.detailDuration}</dd>
              </div>
              <div>
                <dt className="text-[#8b756f]">Format</dt>
                <dd className="mt-1 font-medium">{bombessProject.aspectRatio}</dd>
              </div>
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[1.75rem] bg-[#ddc2bd] p-2 shadow-[0_28px_70px_rgba(74,49,35,0.18)]">
            <video
              controls
              playsInline
              preload="metadata"
              poster={bombessProject.poster}
              aria-label={`${bombessProject.title} video player`}
              className="block max-h-[82svh] w-full rounded-[1.25rem] bg-[#251b16] object-contain"
            >
              <source src={bombessProject.video} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </div>

        <section
          className="mt-20 border-t border-[#352722]/15 pt-10 sm:mt-28 sm:pt-14"
          aria-labelledby="creative-execution"
        >
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#a35f68]">
                The making
              </p>
              <h2
                id="creative-execution"
                className="font-serif text-3xl font-normal sm:text-4xl"
              >
                Creative execution
              </h2>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {bombessProject.capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="flex items-start gap-4 border-b border-[#352722]/10 py-4 text-sm leading-6 text-[#594842]"
                >
                  <span className="pt-0.5 text-xs text-[#a35f68]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Link
          href="/#projects"
          className="mt-14 inline-flex items-center gap-2 text-sm font-medium text-[#594842] transition-colors hover:text-[#a35f68]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Selected Works
        </Link>
      </article>
    </main>
  );
}
