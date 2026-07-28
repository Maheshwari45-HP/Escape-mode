"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CinematicTransitionButton() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/audio/bass-hit.mp3");
  }, []);

  const handleClick = () => {
    setIsTransitioning(true);
    
    // Play bass drop
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }

    // Trigger router push after fade out
    setTimeout(() => {
      router.push("/showcase");
    }, 2500); // 2.5 seconds of cinematic fade to black
  };

  return (
    <>
      <div className="mt-32 mb-16 flex justify-center relative w-full">
        <button
          onClick={handleClick}
          className="group relative overflow-hidden bg-white/5 border border-white/10 px-12 py-6 rounded-sm text-white font-bold tracking-[0.3em] uppercase hover:bg-white/10 transition-all duration-700 hover:shadow-[0_0_50px_rgba(255,255,255,0.1)] hover:-translate-y-1"
        >
          <span className="relative z-10 transition-transform duration-[1.5s] group-hover:scale-105 inline-block">
            See More Projects
          </span>
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[sweep_2s_ease-out_infinite]"></div>
        </button>
      </div>

      {/* Full screen cinematic fade overlay */}
      {isTransitioning && (
        <div 
          className="fixed inset-0 z-[9999] bg-black pointer-events-none flex items-center justify-center transition-all duration-[2000ms] ease-in"
          style={{
            opacity: 1,
            animation: "deepPhase 2.5s forwards"
          }}
        >
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes deepPhase {
          0% {
            opacity: 0;
            backdrop-filter: blur(0px) brightness(1);
            transform: scale(1);
          }
          50% {
            backdrop-filter: blur(20px) brightness(0.5);
            transform: scale(1.05);
          }
          100% {
            opacity: 1;
            backdrop-filter: blur(50px) brightness(0);
            transform: scale(1.1);
          }
        }
      `}} />
    </>
  );
}
