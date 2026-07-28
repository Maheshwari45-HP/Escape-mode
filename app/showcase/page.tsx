"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import TiltCard from "../components/TiltCard";

// Map showcase video files to Drive links (replace placeholders with actual IDs)
const showcaseDriveLinks: Record<string, string> = {
  "showcase_v2.mp4": "https://drive.google.com/file/d/yyyyyyyy/view",
};

function resolveShowcaseDrive(videoPath?: string) {
  if (!videoPath) return undefined;
  const parts = videoPath.split('/');
  const name = parts[parts.length - 1];
  return showcaseDriveLinks[name];
}

interface ShowcaseProject {
  id: string;
  title: string;
  hook: string;
  image: string;
  video?: string;
  theme: string;
  overview: string;
  visuals: string;
  script: string;
  process: string;
}

const showcaseProjects: ShowcaseProject[] = [
  {
    id: "sci-fi",
    title: "Time Freeze",
    hook: "When the world stops… truth starts moving.",
    image: "/projects/ai_short_film.png",
    video: "/projects/showcase_v1.mp4",
    theme: "from-slate-900/40 via-black to-blue-900/30",
    overview: "A surreal exploration of a city frozen in time, where one man becomes the only moving element in a motionless world. As he walks through suspended chaos, he confronts isolation, control, and the unsettling idea that time didn’t stop for everyone—just for him.",
    visuals: "Muted urban tones with cold greys and soft blues, contrasted by sharp highlights on frozen elements. Dust particles suspended mid-air, rain droplets hanging like glass. Dynamic camera movement against completely static environments. Occasional warm light hitting the protagonist. Long shadows, shallow depth of field, and slow cinematic push-ins.",
    script: "V.O: 'They said time heals everything… but what happens when it stops?'\n\nV.O: 'No sound… no movement… just me… and everything I never noticed.'\n\nV.O: 'Or maybe… time didn’t freeze.'\n\nV.O: 'Maybe… I did.'",
    process: "Midjourney → Concept design & character consistency\nComfyUI & SDXL → Node-based frame generation & LoRAs\nHiggsfield AI → Motion generation & camera direction\nDaVinci Resolve → Final color grading & sound sync"
  },
  {
    id: "drama",
    title: "Silent Motion",
    hook: "Everything moved… except what mattered.",
    image: "/projects/ai_demo_reel.png",
    video: "/projects/showcase_v2.mp4",
    theme: "from-stone-900/40 via-black to-neutral-900/30",
    overview: "A minimal yet emotionally charged visual piece capturing the contrast between external motion and internal stillness. As the world flows naturally, the subject feels detached—caught in a quiet space where time moves, but meaning doesn’t.",
    visuals: "Soft natural lighting with a slightly desaturated cinematic grade. Smooth, slow camera movement paired with calm subject motion. Moments that feel almost paused—lingering frames with emotional weight. Subtle depth of field to isolate the subject from surroundings. Clean compositions with negative space to emphasize loneliness and reflection.",
    script: "V.O: 'The world kept moving…'\n\nV.O: 'People kept going…'\n\nV.O: 'But something in me… stayed behind.'\n\nV.O: 'Like I was there… but never really part of it.'",
    process: "Flora AI & Seedance → Node-based visual creation & video synthesis\nCapCut → Edit & pacing\nDaVinci Resolve → Color grading"
  }
];

export default function ShowcasePage() {
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We create a mock audio element for sound effects
    audioRef.current = new Audio();
  }, []);

  const playSound = (type: "hover" | "click") => {
    if (!audioRef.current) return;
    try {
      // Mocking audio paths - the user needs to add these later.
      if (type === "hover") audioRef.current.src = "/audio/whoosh.mp3";
      if (type === "click") audioRef.current.src = "/audio/bass-hit.mp3";

      // In a real environment with actual files, we'd play them.
      // audioRef.current.play().catch(() => {});
    } catch { }
  };

  const handleCardClick = (proj: ShowcaseProject) => {
    playSound("click");
    setSelectedProject(proj);
  };

  const handleClose = () => {
    playSound("hover");
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-900/50 overflow-x-hidden relative selection:text-white">

      {/* Dynamic Background Noise / Cinematic Environment */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        {/* Subtle light rays / fog */}
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(20,10,30,0.8)_0%,rgba(0,0,0,1)_80%)] opacity-80"
        />
      </div>

      <nav className="fixed top-0 w-full z-50 p-8 mix-blend-difference flex justify-between items-center">
        <Link href="/" className="text-white font-bold tracking-widest uppercase hover:opacity-70 transition-opacity">
          ← Back
        </Link>
        <span className="text-xs tracking-[0.3em] text-white/50">CINEMATIC SHOWCASE</span>
      </nav>

      {/* Main Gallery Scroll */}
      <div className="relative z-10 container mx-auto px-6 py-32 min-h-screen pb-64">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-32 max-w-2xl"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 uppercase leading-none drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
            Cinematic<br />Universe
          </h1>
          <p className="text-lg text-neutral-400 font-light tracking-wide max-w-lg leading-relaxed">
            A collection of mood-driven conceptual worlds. Explore the lighting, narrative framing, and generation techniques.
          </p>
        </motion.div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 auto-rows-[400px]">
          {showcaseProjects.map((proj, idx) => (
            <motion.div
              layoutId={`card-container-${proj.id}`}
              key={proj.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.2, ease: "easeOut" }}
              className={`relative cursor-pointer group rounded-sm overflow-hidden 
                ${idx === 0 ? "md:col-span-8" : ""}
                ${idx === 1 ? "md:col-span-4" : ""}
                ${idx === 2 ? "md:col-span-5 relative top-20" : ""}
                ${idx === 3 ? "md:col-span-7" : ""}
              `}
              onMouseEnter={() => playSound("hover")}
              onClick={() => handleCardClick(proj)}
            >
              <TiltCard className="w-full h-full relative transition-transform duration-1000 ease-out group-hover:scale-105 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                <motion.div layoutId={`image-${proj.id}`} className="w-full h-full relative" style={{ transform: "translateZ(10px)" }}>
                  {proj.video ? (
                    <>
                      <a
                        href={resolveShowcaseDrive(proj.video) || proj.video}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 w-full h-full"
                        aria-label={`Open ${proj.title} video in new tab`}
                      />
                      <Image src={proj.image} alt={proj.title} fill className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                    </>
                  ) : (
                    <Image src={proj.image} alt={proj.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  )}
                  {/* Cinematic Grading Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  {/* Light sweep effect on hover */}
                  <div className="absolute inset-0 w-[50%] h-[200%] bg-white/10 -skew-x-12 -translate-x-[150%] group-hover:animate-[sweep_1.5s_ease-out]"></div>
                </motion.div>

                <motion.div layoutId={`text-${proj.id}`} className="absolute bottom-0 left-0 p-8 w-full z-20" style={{ transform: "translateZ(40px)" }}>
                  <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white mb-2 drop-shadow-2xl">{proj.title}</h2>
                  <p className="text-neutral-300 font-light max-w-sm transform translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100 italic drop-shadow-xl">
                    &quot;{proj.hook}&quot;
                  </p>
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* End of Scroll Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ margin: "-200px" }}
        transition={{ duration: 2 }}
        className="min-h-[60vh] w-full flex flex-col items-center justify-center relative z-10 py-32"
      >
        <p className="text-2xl md:text-4xl font-light italic tracking-widest text-neutral-500 opacity-60 mb-24 text-center">
          &quot;Every story... is waiting to be discovered.&quot;
        </p>

        {/* Explore More Work Section */}
        <div className="text-center space-y-10">
          <h3 className="text-lg md:text-xl font-bold uppercase tracking-[0.3em] text-white/80">
            Explore More Work
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/ads" className="group px-10 py-5 border border-white/10 bg-white/5 hover:border-purple-500 hover:bg-purple-500/20 text-white rounded-sm transition-all duration-300 hover:-translate-y-1 shadow-[0_0_15px_rgba(168,85,247,0)] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="font-semibold tracking-[0.2em] uppercase text-sm relative z-10">Performance Ads</span>
            </Link>
            
            <Link href="/mockups" className="group px-10 py-5 border border-white/10 bg-white/5 hover:border-blue-500 hover:bg-blue-500/20 text-white rounded-sm transition-all duration-300 hover:-translate-y-1 shadow-[0_0_15px_rgba(59,130,246,0)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] backdrop-blur-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="font-semibold tracking-[0.2em] uppercase text-sm relative z-10">Coffee Break Work</span>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Detail Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className={`fixed inset-0 z-[100] bg-gradient-to-br ${selectedProject.theme} overflow-y-auto overflow-x-hidden`}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-8 right-8 z-[110] text-white/50 hover:text-white uppercase tracking-widest text-sm font-bold transition-colors mix-blend-difference"
            >
              ✕ Close Cinematic
            </button>

            <div className="min-h-screen flex flex-col items-center pt-32 pb-32 px-6">

              <div className="w-full max-w-5xl relative">
                <motion.div layoutId={`card-container-${selectedProject.id}`} className="relative w-full aspect-video rounded-xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] mb-16">
                  <motion.div layoutId={`image-${selectedProject.id}`} className="w-full h-full relative">
                    {selectedProject.video ? (
                      <>
                        <a
                          href={resolveShowcaseDrive(selectedProject.video) || selectedProject.video}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 w-full h-full"
                          aria-label={`Open ${selectedProject.title} video in new tab`}
                        />
                        <Image src={selectedProject.image} alt={selectedProject.title} fill className="object-cover" />
                      </>
                    ) : (
                      <Image src={selectedProject.image} alt={selectedProject.title} fill className="object-cover" />
                    )}
                    <div className="absolute inset-0 bg-black/20"></div>
                  </motion.div>
                </motion.div>

                <motion.div layoutId={`text-${selectedProject.id}`} className="text-center mb-24">
                  <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">{selectedProject.title}</h1>
                  <p className="text-xl md:text-2xl text-neutral-300 font-light italic opacity-80 mb-6">&quot;{selectedProject.hook}&quot;</p>
                  <div className="w-px h-24 bg-gradient-to-b from-white/50 to-transparent mx-auto"></div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24"
                >
                  <div className="space-y-12">
                    <section>
                      <h3 className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-4 border-b border-white/10 pb-2">Overview</h3>
                      <p className="text-lg leading-relaxed text-neutral-200">{selectedProject.overview}</p>
                    </section>
                    <section>
                      <h3 className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-4 border-b border-white/10 pb-2">Cinematic Visuals</h3>
                      <p className="text-lg leading-relaxed text-neutral-200">{selectedProject.visuals}</p>
                    </section>
                  </div>

                  <div className="space-y-12">
                    <section>
                      <h3 className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-4 border-b border-white/10 pb-2">Voice-Over Script</h3>
                      <p className="text-xl leading-relaxed text-white font-mono italic p-6 bg-black/40 border border-white/5 rounded-sm shadow-xl whitespace-pre-wrap">
                        {selectedProject.script}
                      </p>
                    </section>
                    <section>
                      <h3 className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-4 border-b border-white/10 pb-2">Process Stack</h3>
                      <p className="text-lg leading-relaxed text-neutral-200 whitespace-pre-wrap">{selectedProject.process}</p>
                    </section>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global styles for animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer {
          0% { transform: translateX(-150%) skewX(-12deg); }
          100% { transform: translateX(150%) skewX(-12deg); }
        }
        @keyframes sweep {
          0% { transform: translateX(-150%) skewX(-12deg); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(150%) skewX(-12deg); opacity: 0; }
        }
      `}} />
    </div>
  );
}
