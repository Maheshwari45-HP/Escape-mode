import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { platformFilmProjects, platformFilmsCategory } from "../../data/platformFilms";

type PlatformFilmPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PlatformFilmPageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = platformFilmProjects.find((item) => item.slug === slug);

  return {
    title: film ? `${film.title} | Escape Mode` : "Platform Film | Escape Mode",
    description: film?.description,
    robots: { index: false, follow: false },
  };
}

export default async function PlatformFilmPage({
  params,
}: PlatformFilmPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const film = platformFilmProjects.find((item) => item.slug === slug);

  if (!film) notFound();

  return (
    <main className="min-h-screen bg-[#110720] text-white">
      <Header />
      <article className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:px-8 md:pt-36">
        <Link
          href="/#projects"
          className="mb-10 inline-flex text-sm text-white/60 transition-colors hover:text-white"
        >
          &larr; Back to Selected Works
        </Link>

        <header className="mb-10 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">
            {platformFilmsCategory}
          </p>
          <h1 className="mb-5 text-3xl font-bold leading-tight md:text-5xl">
            {film.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-white/65 md:text-lg">
            {film.description}
          </p>
        </header>

        <div className="mb-12 overflow-hidden rounded-xl border border-white/10 bg-black">
          <video
            controls
            playsInline
            preload="metadata"
            poster={film.poster}
            aria-label={`${film.title} video player`}
            className="block h-auto max-h-[75vh] w-full object-contain"
          >
            <source src={film.video} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-8 md:grid-cols-[1fr_1.2fr]">
          <section aria-labelledby="film-details">
            <h2 id="film-details" className="mb-5 text-xl font-semibold">
              Project Details
            </h2>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-6 border-b border-white/10 pb-3">
                <dt className="text-white/50">Platform</dt>
                <dd>Created using {film.platform}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-white/10 pb-3">
                <dt className="text-white/50">Duration</dt>
                <dd>{film.duration}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="film-capabilities">
            <h2 id="film-capabilities" className="mb-5 text-xl font-semibold">
              Production Capabilities
            </h2>
            <ul className="grid gap-3 text-sm text-white/70 sm:grid-cols-2">
              {film.capabilities.map((capability) => (
                <li key={capability} className="border-l border-purple-400/60 pl-3">
                  {capability}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}