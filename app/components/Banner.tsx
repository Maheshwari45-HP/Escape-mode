"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import TiltCard from "./TiltCard";

const texts = [
  "AI Creative Director",
  "GenAI Artist",
  "ComfyUI Pipeline Specialist",
  "Cinematic AI Video Director"
];

export default function Banner(): React.JSX.Element {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentText = texts[currentTextIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(50);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length - 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setTypingSpeed(100);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }, 50);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTextIndex, typingSpeed]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center ">
          
          {/* Right side - Image */}
          <div className="flex justify-center lg:justify-end relative w-full lg:w-auto z-20">
            <TiltCard className="relative top-10">
              {/* Mobile Hello */}
              <div className="lg:hidden -top-150 z-10" style={{ transform: "translateZ(40px)" }}>
                <div className="relative inline-block">
                  <Image
                    src="/assets/arrow.png"
                    alt="Arrow pointer"
                    width={80}
                    height={80}
                    className="absolute top-5 rotate-z-280"
                  />
                  <p className="text-white text-lg whitespace-nowrap">
                    Hello! I Am{" "}
                    <span className="text-purple-400">Maheshwari Khobare</span>
                  </p>
                </div>
              </div>

              <div style={{ transform: "translateZ(20px)" }}>
                <Image
                  src="/assets/female-avatar-provided.jpg"
                  alt="Maheshwari Khobare - GenAI Artist"
                  width={300}
                  height={300}
                  className="max-w-md rounded-full shadow-[0_0_50px_rgba(168,85,247,0.4)] relative z-10"
                  priority
                />
              </div>
              <Image
                src="/assets/female-avatar-provided.jpg"
                alt="Maheshwari Khobare - GenAI Artist"
                width={300}
                height={300}
                className="max-w-md blur-2xl opacity-50 rounded-full absolute top-0 left-0"
                style={{ transform: "translateZ(-20px)" }}
                priority
              />
            </TiltCard>
          </div>

          {/* Left side - Text */}
          <div className="flex-1 space-y-6 text-center lg:text-left pt-20 lg:pt-0">

            {/* Desktop Hello */}
            <div className="hidden lg:inline-block relative">
              <Image
                src="/assets/arrow.png"
                alt="Arrow pointer"
                width={100}
                height={100}
                className="absolute"
                style={{ left: "-100px", top: "-50px" }}
              />
              <p className="text-white text-lg">
                Hello! I Am{" "}
                <span className="text-purple-400">Maheshwari Khobare</span>
              </p>
            </div>

            {/* Headline */}
            <div>
              <p className="text-xl lg:text-2xl text-purple-300 mb-2 font-light tracking-wide uppercase">Cinematic Storyteller</p>
              <h1 className="text-5xl tracking-tight lg:text-7xl font-semibold text-white leading-tight">
                Crafting worlds<br />
                <span className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">with AI</span>
              </h1>
              <p className="text-lg text-white/80 mt-4 leading-relaxed max-w-xl">
                Specializing in cinematic AI production, node-based workflows, and image-to-video pipelines with SDXL, ComfyUI, Midjourney, Higgsfield AI, Seedance, and Flora AI.
              </p>
            </div>

          </div>
        </div>

        {/* Bottom section */}
        <div className="space-y-4 pt-15 text-center lg:text-left mt-10">

          <p className="text-4xl lg:text-5xl text-white font-bold h-16">
            I&apos;m an {displayedText}
            <span className="animate-pulse text-purple-500">|</span>
          </p>

          <p className="text-lg lg:text-xl text-white/90 tracking-wide font-light">
            Bringing node-based workflows, composition, and cinematic direction to AI pipelines.
          </p>

          <div className="flex gap-4 justify-center lg:justify-start pt-6">
            <Link href="/showcase" className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-medium transition-all hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              View Cinematic Work
            </Link>
            <Link href="/#contact" className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-all hover:scale-105 backdrop-blur-md border border-white/10">
              Let&apos;s Connect
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}