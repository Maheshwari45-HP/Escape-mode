"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import TiltCard from "../components/TiltCard";

const adProjects = [
  {
    id: 1,
    title: "Product Demo",
    hook: "Feature Showcase",
    video: "/ads/demo.mp4",
  },
  {
    id: 2,
    title: "Beverage Campaign 1",
    hook: "Refreshing Hook",
    video: "/ads/Drink_ad.mp4",
  },
  {
    id: 3,
    title: "Healthcare Initiative",
    hook: "Trust & Empathy",
    video: "/ads/Hospital.mp4",
  },
  {
    id: 4,
    title: "E-Commerce Promo",
    hook: "High Conversion",
    video: "/ads/eccom.mp4",
  },
  {
    id: 5,
    title: "Beverage Campaign 2",
    hook: "Dynamic Reveal",
    video: "/ads/Drink_ad_2.mp4",
  },
  {
    id: 6,
    title: "Services Ad",
    hook: "Story Driven",
    video: "/ads/web_ser_ad.mp4",
  }
];

// No ad Drive links provided yet — fallback will open local video paths if present.
const adDriveLinks: Record<string, string> = {};

function resolveAdDrive(videoPath?: string) {
  if (!videoPath) return undefined;
  const parts = videoPath.split('/');
  const name = parts[parts.length - 1];
  return adDriveLinks[name];
}

export default function AdsPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-900/50 relative overflow-x-hidden">
      
      {/* Background Noise & Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 p-8 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/10">
        <Link href="/showcase" className="text-white font-bold tracking-widest uppercase hover:text-purple-400 transition-colors flex items-center gap-2 text-sm">
          <span>←</span> Back to Showcase
        </Link>
        <span className="text-xs tracking-[0.3em] text-white/50">PERFORMANCE ADS</span>
      </nav>

      <main className="relative z-10 container mx-auto px-6 pt-40 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase leading-none drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-purple-400">
            Performance<br />Ads
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-light tracking-wide leading-relaxed max-w-2xl mb-16">
            Creatives engineered to stop the scroll. Combining psychological hooks with striking visuals to maximize conversion rates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 perspective-[2000px]">
          {adProjects.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.8, type: "spring", stiffness: 100 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <TiltCard className="aspect-[4/5] bg-white/5 border border-white/10 rounded-xl overflow-hidden relative group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                <button
                  onClick={() => {
                    const link = resolveAdDrive(item.video);
                    if (link) window.open(link, '_blank', 'noopener,noreferrer');
                    else window.open(item.video, '_blank', 'noopener,noreferrer');
                  }}
                  className="absolute inset-0 w-full h-full bg-[url('/noise.png')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  aria-label={`Open ${item.title} video in new tab`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-purple-900/10 group-hover:bg-purple-900/30 transition-colors duration-500 z-10 pointer-events-none"></div>
                <div className="absolute bottom-8 left-8 z-20">
                  <p className="text-white font-bold text-2xl mb-1 drop-shadow-2xl">{item.title}</p>
                  <p className="text-purple-400 text-sm font-medium tracking-widest uppercase drop-shadow-xl">{item.hook}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </main>

    </div>
  );
}
