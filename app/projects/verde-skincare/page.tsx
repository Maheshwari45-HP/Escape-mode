import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { verdeProject } from "../../data/verde";

export const metadata: Metadata = {
  title: `${verdeProject.title} | Escape Mode`,
  description: verdeProject.description,
};

export default function VerdeSkincarePage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#f3e8dc] text-[#35271f]">
      <header className="border-b border-[#35271f]/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide text-[#35271f] transition-colors hover:text-[#a76650]"
          >
            Escape Mode
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#59473c] transition-colors hover:text-[#a76650]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Selected Works
          </Link>
        </nav>
      </header>

      <article className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,0.75fr)] lg:gap-16">
          <div className="lg:sticky lg:top-10">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#a76650]">
              {verdeProject.detailCategory} <span className="px-2 text-[#a76650]/50">/</span> Personal Concept
            </p>
            <h1 className="max-w-3xl font-serif text-5xl font-normal leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              VERDE
              <span className="mt-2 block text-2xl italic tracking-normal text-[#8b6755] sm:text-3xl">
                <span aria-hidden="true">— </span>
                The Art of Skincare
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-[#59473c] sm:text-lg sm:leading-8">
              {verdeProject.description} {verdeProject.overview}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#35271f]/15 py-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[#8b7568]">Project type</dt>
                <dd className="mt-1 font-medium">{verdeProject.projectType}</dd>
              </div>
              <div>
                <dt className="text-[#8b7568]">My role</dt>
                <dd className="mt-1 font-medium">{verdeProject.role}</dd>
              </div>
              <div>
                <dt className="text-[#8b7568]">Platform</dt>
                <dd className="mt-1 font-medium">{verdeProject.platform}</dd>
              </div>
              <div>
                <dt className="text-[#8b7568]">Duration</dt>
                <dd className="mt-1 font-medium">{verdeProject.duration}</dd>
              </div>
              <div>
                <dt className="text-[#8b7568]">Format</dt>
                <dd className="mt-1 font-medium">{verdeProject.aspectRatio}</dd>
              </div>
            </dl>
          </div>

          <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-[1.75rem] bg-[#d8c2b0] p-2 shadow-[0_28px_70px_rgba(74,49,35,0.18)]">
            <video
              controls
              playsInline
              preload="metadata"
              poster={verdeProject.poster}
              aria-label={`${verdeProject.title} video player`}
              className="block max-h-[82svh] w-full rounded-[1.25rem] bg-[#251b16] object-contain"
            >
              <source src={verdeProject.video} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </div>

        <section className="mt-20 border-t border-[#35271f]/15 pt-10 sm:mt-28 sm:pt-14" aria-labelledby="creative-execution">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#a76650]">
                The making
              </p>
              <h2 id="creative-execution" className="font-serif text-3xl font-normal sm:text-4xl">
                Creative execution
              </h2>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {verdeProject.capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="flex items-start gap-4 border-b border-[#35271f]/10 py-4 text-sm leading-6 text-[#59473c]"
                >
                  <span className="pt-0.5 text-xs text-[#a76650]/70">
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
          className="mt-14 inline-flex items-center gap-2 text-sm font-medium text-[#59473c] transition-colors hover:text-[#a76650]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Selected Works
        </Link>
      </article>
    </main>
  );
}
