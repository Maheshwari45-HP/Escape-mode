"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import TiltCard from "../components/TiltCard";

const mockupProjects = [
  {
    id: 2,
    title: "Vibrant Logo",
    hook: "Branding Concept",
    media: "/mockups/bright_vibrant_logo.jpg",
    type: "image"
  },
  {
    id: 3,
    title: "Bold Typography",
    hook: "Fashion Branding",
    media: "/mockups/bold_typography.jpg",
    type: "image"
  },
  {
    id: 4,
    title: "Pink E-Commerce",
    hook: "Web Design",
    media: "/mockups/pink_ecommerce.jpg",
    type: "image"
  },
  {
    id: 5,
    title: "3D Portfolio Mockup",
    hook: "Web Design Showcase",
    media: "/mockups/3d_portfolio.jpg",
    type: "image"
  },
  {
    id: 6,
    title: "Landing Page",
    hook: "Clean UI/UX",
    media: "/mockups/landing_page.jpg",
    type: "image"
  }
];

export default function MockupsPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-900/50 relative overflow-x-hidden">
      
      {/* Background Noise & Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 p-8 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/10">
        <Link href="/showcase" className="text-white font-bold tracking-widest uppercase hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
          <span>←</span> Back to Showcase
        </Link>
        <span className="text-xs tracking-[0.3em] text-white/50">COFFEE BREAK WORK</span>
      </nav>

      <main className="relative z-10 container mx-auto px-6 pt-40 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase leading-none drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-400">
            Coffee Break<br />Work
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-light tracking-wide leading-relaxed max-w-2xl mb-16">
            Hyper-realistic branding and product visualizations. Elevating digital products through premium presentation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 perspective-[2000px]">
          {mockupProjects.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.8, type: "spring", stiffness: 100 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <TiltCard className="aspect-[4/5] md:aspect-video bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
                {item.type === 'video' ? (
                  <video 
                    src={item.media} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                ) : (
                  <Image 
                    src={item.media} 
                    alt={item.title}
                    fill
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" style={{ transform: "translateZ(10px)" }}></div>
                
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-blue-900/30 transition-colors duration-500 z-10 pointer-events-none" style={{ transform: "translateZ(20px)" }}></div>
                <div className="absolute bottom-8 left-8 z-20" style={{ transform: "translateZ(50px)" }}>
                  <p className="text-white font-bold text-2xl md:text-3xl mb-2 drop-shadow-2xl">{item.title}</p>
                  <p className="text-blue-400 text-sm font-medium tracking-widest uppercase drop-shadow-xl">{item.hook}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </main>

    </div>
  );
}
