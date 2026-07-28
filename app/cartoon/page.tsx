"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CartoonPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-pink-900/50 relative overflow-x-hidden">
      
      {/* Background Noise & Gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-pink-900/20 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 p-8 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/10">
        <Link href="/showcase" className="text-white font-bold tracking-widest uppercase hover:text-pink-400 transition-colors flex items-center gap-2 text-sm">
          <span>←</span> Back to Showcase
        </Link>
        <span className="text-xs tracking-[0.3em] text-white/50">STYLIZED ART</span>
      </nav>

      <main className="relative z-10 container mx-auto px-6 pt-40 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase leading-none drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-400">
            Stylized<br />Art
          </h1>
          <p className="text-xl md:text-2xl text-neutral-400 font-light tracking-wide leading-relaxed max-w-2xl mb-16">
            Expressive character design, vibrant environments, and storybook illustrations crafted with a distinct visual identity.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Placeholder items for Stylized Art */}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <motion.div 
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + (item * 0.05), duration: 0.5 }}
              className="aspect-square bg-white/5 border border-white/10 rounded-xl overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {/* Image placeholder */}
              <div className="absolute inset-0 bg-pink-900/20 group-hover:bg-pink-900/40 transition-colors duration-500"></div>
              <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-bold text-lg mb-1">Character #{item}</p>
                <p className="text-pink-400 text-xs font-medium tracking-wide">Concept Art</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

    </div>
  );
}
