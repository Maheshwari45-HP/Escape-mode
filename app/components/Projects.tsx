"use client";

import React, { useState, useEffect, useMemo, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, 
  Search, 
  SlidersHorizontal, 
  Clock, 
  Sparkles, 
  X, 
  ArrowRight, 
  Calendar, 
  User, 
  Folder,
  Wrench,
  Film,
  Info
} from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string; // Primary category badge
  categories: string[]; // All tags for filtering
  description: string;
  duration: string;
  tools: string[];
  software: string[];
  thumbnail: string;
  video: string;
  featured?: boolean;
  views: number;
  date: string;
  
  // Detailed info for the premium modal
  overview: string;
  objective: string;
  workflow: string;
  prompt: string;
  client?: string;
  behindTheScenes?: string[];
  slug: string;
}

// 15 realistic projects covering all required categories
const projectsData: Project[] = [
  {
    id: 1,
    title: "Echoes of Tomorrow",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "An award-winning AI sci-fi short film exploring human heritage on a derelict, post-apocalyptic Earth.",
    duration: "2:45",
    tools: ["ComfyUI", "SDXL", "Higgsfield AI", "Midjourney"],
    software: ["DaVinci Resolve", "After Effects"],
    thumbnail: "/projects/echoes_of_tomorrow_thumb.jpg",
    video: "/projects/ai_short_film_video.mp4",
    featured: true,
    views: 18450,
    date: "2026-06-15",
    overview: "Echoes of Tomorrow is a speculative sci-fi short film tracking an autonomous probe as it scans a desolate post-human Earth. The film emphasizes mood, scale, atmospheric lighting, and character facial consistency across multiple shots.",
    objective: "To demonstrate cinematic character consistency and emotional storytelling using node-based AI pipelines, pushing the boundaries of autonomous visual narrative.",
    workflow: "Concept design crafted in Midjourney. Character consistency and keyframes generated via SDXL and ComfyUI pipelines. Motion synthesis driven by Higgsfield AI with camera angle controls. Assembled, color-graded, and sound-designed in DaVinci Resolve.",
    prompt: "Cinematic medium close-up, female astronaut looking at a holographic projection, face illuminated by soft cyan light, dust particles floating in zero gravity, anamorphic lens flares, photorealistic skin textures, 8k resolution, Arri Alexa Mini --style raw --ar 16:9",
    client: "Self-Initiated (AI Showcase)",
    behindTheScenes: ["/projects/echoes_of_tomorrow_thumb.jpg", "/projects/ai_demo_reel.png", "/projects/project-1.png"],
    slug: "echoes-of-tomorrow"
  },
  {
    id: 2,
    title: "Sizzle & Slice Pizza",
    category: "Food Commercial",
    categories: ["All", "Food Commercials"],
    description: "A high-octane commercial concept featuring slow-motion liquid dynamics, melting cheese, and macro shots.",
    duration: "0:30",
    tools: ["Flora AI", "SDXL", "Seedance", "Midjourney"],
    software: ["Premiere Pro", "Audition"],
    thumbnail: "/projects/sizzle_slice_pizza_thumb.png",
    video: "/projects/sizzle_slice_pizza.mp4",
    featured: false,
    views: 12100,
    date: "2026-05-10",
    overview: "A speculative commercial campaign for a premium pizza brand. The focus was on capturing the sensory experience of freshly baked pizza through slow-motion physics and steam simulations.",
    objective: "Recreate high-end tabletop food styling and macro cinematography using node-based Flora AI workflows and Seedance video generation.",
    workflow: "Drafted concept storyboard in Midjourney. Generated detailed food texture frames using SDXL. Translated those to fluid movement using Flora AI node workflows and Seedance. Color-graded in Premiere Pro.",
    prompt: "Macro close-up, mozzarella cheese melting and stretching as a pizza slice is pulled away, steam gently rising, bubbles sizzling, golden hour light, high frame rate, commercial look, photorealistic, 8k --ar 16:9",
    client: "Dough & Co. Pizzeria",
    behindTheScenes: ["/projects/ai_demo_reel.png", "/projects/project-2.png"],
    slug: "sizzle-slice-pizza"
  },
  {
    id: 4,
    title: "Classic Burger Sizzle",
    category: "Food Commercial",
    categories: ["All", "Food Commercials"],
    description: "A premium macro commercial highlighting the layering and fresh ingredients of a classic flame-grilled burger.",
    duration: "0:30",
    tools: ["Midjourney", "ComfyUI", "Seedance", "SDXL"],
    software: ["DaVinci Resolve", "After Effects"],
    thumbnail: "/projects/burger_thumb.jpg",
    video: "/projects/burger_video.mp4",
    featured: false,
    views: 14800,
    date: "2026-06-20",
    overview: "This project explores cinematic food styling, featuring slow-motion ingredient drops, melting cheese, and sauces. Created entirely with node-based AI visual generators.",
    objective: "To simulate high-end food advertising aesthetics, including smoke, steam, and sauce physics, using ComfyUI pipelines.",
    workflow: "Generated base style frames in Midjourney. Simulated ingredient motion in Seedance and ComfyUI node workflows. Added sound design, color grading, and timing adjustments in DaVinci Resolve.",
    prompt: "Macro close-up shot, gourmet cheese burger with fresh tomato slices, red onions, lettuce, ketchup dripping down, slow motion assembly, steam rising, commercial lighting --ar 16:9",
    client: "Flame & Bun Co.",
    behindTheScenes: ["/projects/project-1.png", "/projects/project-2.png"],
    slug: "classic-burger-sizzle"
  },
  {
    id: 3,
    title: "The Oasis Residences",
    category: "Real Estate Commercial",
    categories: ["All", "Real Estate Commercials"],
    description: "A cinematic walkthrough of a modernist luxury penthouse, showing off architectural details and sunset reflections.",
    duration: "1:15",
    tools: ["Midjourney", "Higgsfield AI", "Flora AI", "SDXL"],
    software: ["After Effects", "Premiere Pro"],
    thumbnail: "/projects/oasis_residences_thumb.png",
    video: "/projects/oasis_residences.mp4",
    featured: false,
    views: 8900,
    date: "2026-04-20",
    overview: "An immersive real estate visualization commercial presenting a high-end luxury villa. This project highlights seamless indoor-outdoor transitions and photorealistic light refractions.",
    objective: "Simulate a premium drone and steadicam tour of a high-end architectural property before construction begins.",
    workflow: "Generated floor plans and aesthetic styles in Midjourney, animated fluid fly-throughs using Flora AI node workflows and Higgsfield AI, and edited in Premiere.",
    prompt: "Cinematic slow steadycam shot, walking from a luxurious minimalist living room out to a sunlit infinity pool overlooking a red desert canyon at sunset, luxury real estate showcase --ar 16:9",
    client: "Horizon Developments",
    behindTheScenes: ["/projects/project-1.png", "/projects/hospital.png"],
    slug: "oasis-residences"
  },
  {
    id: 6,
    title: "Hyperion Supercar Reveal",
    category: "Automotive",
    categories: ["All", "Automotive"],
    description: "A high-speed promotional video showcasing an electric supercar drifting through neon-lit city streets.",
    duration: "1:20",
    tools: ["SDXL", "ComfyUI", "Higgsfield AI"],
    software: ["DaVinci Resolve", "Premiere Pro"],
    thumbnail: "/projects/automotive_thumb.jpg",
    video: "/projects/automotive_video.mp4",
    featured: false,
    views: 19500,
    date: "2026-06-10",
    overview: "An automotive marketing concept showcasing the high-performance capabilities of a futuristic electric sports car. Focuses on speed, rain particle effects, and neon reflections.",
    objective: "Deliver a commercial that highlights fast tracking camera shots, realistic car reflections, and wheel spinning motion.",
    workflow: "Car concepts generated in SDXL and ComfyUI pipelines. Motion paths and drift angles generated with Higgsfield AI camera control. Final compositing and speed ramping in DaVinci.",
    prompt: "Sleek matte-black electric sports car drifting on wet city streets at night, glowing neon tires, rain droplets hitting the camera lens, extreme motion blur, action shot --ar 16:9",
    client: "Hyperion Motors",
    behindTheScenes: ["/projects/project-2.png", "/projects/project-1.png"],
    slug: "hyperion-supercar"
  },
  {
    id: 22,
    title: "Mahindra Thar",
    category: "Automotive",
    categories: ["All", "Automotive"],
    description: "A rugged automotive showcase highlighting the Mahindra Thar on challenging terrain with dramatic lighting.",
    duration: "0:45",
    tools: ["SDXL", "ComfyUI", "Higgsfield AI"],
    software: ["DaVinci Resolve", "Premiere Pro"],
    thumbnail: "/projects/automotive_thumb.jpg",
    video: "/projects/mahindra_thar.mp4",
    featured: false,
    views: 8300,
    date: "2026-08-05",
    overview: "A cinematic automotive concept film for the Mahindra Thar, emphasizing off-road ruggedness, dust-filled trails, and bold silhouette lighting.",
    objective: "Showcase the Thar's adventurous spirit through dramatic camera movement, terrain lighting, and realistic atmosphere.",
    workflow: "Generated rugged exterior shots in SDXL, composited dust, motion, and lens effects with ComfyUI, and polished the final edit in DaVinci Resolve.",
    prompt: "Wide shot of a Mahindra Thar traversing dusty off-road terrain at golden hour, dramatic sunlight, dust plume trailing behind, cinematic adventure commercial --ar 16:9",
    client: "Mahindra Automotive",
    behindTheScenes: ["/projects/automotive_thumb.jpg"],
    slug: "mahindra-thar"
  },
  {
    id: 7,
    title: "Vanguard Global Tech",
    category: "Corporate Film",
    categories: ["All", "Corporate Films"],
    description: "A clean, modern corporate presentation detailing global tech solutions and team collaboration.",
    duration: "2:00",
    tools: ["Midjourney", "Flora AI", "Seedance"],
    software: ["Premiere Pro", "After Effects"],
    thumbnail: "/projects/corporate_thumb.jpg",
    video: "/ads/web_ser_ad.mp4",
    featured: false,
    views: 7400,
    date: "2026-03-12",
    overview: "A brand anthem video for a multinational green-tech enterprise. It combines high-end office environments, solar farms, and abstract data graphics into a unified corporate vision.",
    objective: "Establish a warm, trustworthy, and technologically advanced image for corporate clients.",
    workflow: "Designed b-roll sequences using Midjourney concept design, animated frames using Flora AI node workflows and Seedance, added clean lower thirds in After Effects.",
    prompt: "Architectural clean tech corporate office, diverse business professionals working around a large clean table, warm sun rays filtering through windows, corporate cinematography --ar 16:9",
    client: "Vanguard Tech Group",
    behindTheScenes: ["/projects/hospital.png", "/projects/hospital-dashboard.png"],
    slug: "vanguard-global-tech"
  },
  {
    id: 15,
    title: "Golden Samosa Campaign",
    category: "Food Commercial",
    categories: ["All", "Food Commercials"],
    description: "A mouth-watering commercial featuring slow-motion spice dusting, hot oil sizzling, and crispy textures.",
    duration: "0:20",
    tools: ["ComfyUI", "Midjourney", "Seedance", "SDXL"],
    software: ["DaVinci Resolve", "Premiere Pro"],
    thumbnail: "/projects/golden_samosa_thumb.png",
    video: "/projects/golden_samosa_ad.mp4",
    featured: false,
    views: 9200,
    date: "2026-06-01",
    overview: "A high-end, sensory-focused food commercial highlighting the creation of crispy samosas. Designed to evoke hunger and visual appeal within seconds.",
    objective: "Demonstrate realistic steam simulation, oil physics, and fine dry particle/spice simulations in generative AI food photography.",
    workflow: "Storyboarded in Midjourney. Generated food texture frames via SDXL & ComfyUI pipelines, then animated frying dynamics and steam using Seedance. Edited in DaVinci Resolve.",
    prompt: "Macro close-up, a crispy golden samosa being fried in sizzling hot oil, tiny bubbles rising, steam ascending, dustings of chat masala falling in slow motion, luxury advertising style --ar 16:9",
    client: "The Grand Feast Kitchen",
    behindTheScenes: ["/projects/project-1.png", "/projects/project-2.png"],
    slug: "golden-samosa"
  },
  {
    id: 16,
    title: "Pocket FM Audio Drama",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "An emotional AI short film narrative capturing late-night calls, suspenseful storytelling, and dramatic tension.",
    duration: "1:45",
    tools: ["Midjourney", "Seedance", "ComfyUI", "Higgsfield AI"],
    software: ["DaVinci Resolve", "After Effects"],
    thumbnail: "/projects/pocket_fm_story_thumb.png",
    video: "/projects/pocket_fm_story.mp4",
    featured: false,
    views: 15300,
    date: "2026-07-20",
    overview: "A gripping short film sequence commissioned for a Pocket FM audio drama adaptation. It centers on an intense late-night moment when a son receives repeated missed calls from 'Maa' amidst a dark room.",
    objective: "Bring audio-first stories to life with cinematic AI visual storytelling, evocative lighting, and emotional realism.",
    workflow: "Script and moodboard derived from Pocket FM audio episodes. Visual frames generated in Midjourney with moody neon lighting. Video elements synthesized using Seedance & ComfyUI pipelines. Edited in DaVinci Resolve.",
    prompt: "Cinematic moody shot of a smartphone vibrating on a wooden desk next to a coffee mug, screen glowing with 'Maa - 12 Missed Calls', rain outside the window, photorealistic drama film style --ar 16:9",
    client: "Pocket FM Series",
    behindTheScenes: ["/projects/pocket_fm_story_thumb.png", "/projects/ai_demo_reel.png"],
    slug: "pocket-fm-story"
  },
  {
    id: 17,
    title: "Ganesh & Mushak Prank",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "A heartwarming 3D animated short film featuring Little Ganesh, his companion Mushak, and playful forest creatures.",
    duration: "1:30",
    tools: ["Midjourney", "Flora AI", "ComfyUI", "Seedance"],
    software: ["DaVinci Resolve", "Blender"],
    thumbnail: "/projects/ganesh_mushak_prank_thumb.png",
    video: "/projects/ganesh_mushak_prank.mp4",
    featured: false,
    views: 21400,
    date: "2026-07-25",
    overview: "A vibrant 3D animated story showcasing the playful mischief of Bal Ganesh and his loyal vahana Mushak alongside curious monkeys and squirrels outside a grand ancient temple.",
    objective: "To create Pixar-quality 3D character animation and expressive facial visuals using generative AI workflows and cinematic camera movement.",
    workflow: "Designed 3D character concepts in Midjourney. Animated character interactions and creature movements in Flora AI node workflows & Seedance. Color-graded in DaVinci Resolve.",
    prompt: "Cute 3D animated Bal Ganesh sitting by an ancient carved stone temple pillar with Mushak the mouse, surrounded by playful monkeys and squirrels next to a giant stack of golden laddus, bright sunny day, Pixar animation style, 8k resolution --ar 9:16",
    client: "Devotional AI Animated Series",
    behindTheScenes: ["/projects/ganesh_mushak_prank_thumb.png", "/projects/ai_demo_reel.png"],
    slug: "ganesh-mushak-prank"
  },
  {
    id: 18,
    title: "Honda Motorcycle Commercial",
    category: "Automotive",
    categories: ["All", "Automotive"],
    description: "A sleek, moody automotive commercial highlighting the craftsmanship, metallic curves, and matte black finish of a Honda motorcycle.",
    duration: "0:45",
    tools: ["Midjourney", "Higgsfield AI", "SDXL", "ComfyUI"],
    software: ["DaVinci Resolve", "Premiere Pro", "After Effects"],
    thumbnail: "/projects/honda_motorcycle_thumb.png",
    video: "/projects/honda_motorcycle.mp4",
    featured: false,
    views: 18900,
    date: "2026-07-27",
    overview: "A premium automotive commercial showcasing the matte-black sculpted fuel tank, silver emblem, and mechanical precision of a Honda café racer in a moody studio environment.",
    objective: "Highlight realistic metallic reflections, precision studio lighting, and tactile material textures using generative AI automotive rendering.",
    workflow: "Designed cinematic motorcycle detail shots in Midjourney and SDXL. Generated smooth pan and zoom movements using Higgsfield AI and ComfyUI pipelines. Color-graded in DaVinci Resolve.",
    prompt: "Macro close-up shot of matte black Honda motorcycle fuel tank with metallic silver emblem, dark studio lighting, rim light highlighting curves, cinematic commercial photography --ar 16:9",
    client: "Honda Motors",
    behindTheScenes: ["/projects/honda_motorcycle_thumb.png"],
    slug: "honda-motorcycle-commercial"
  },
  {
    id: 19,
    title: "The Last Goodbye",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "A poignant, moody short film capturing an emotional farewell conversation between two people at a quiet urban café.",
    duration: "2:15",
    tools: ["Midjourney", "Seedance", "Flora AI", "ComfyUI"],
    software: ["DaVinci Resolve", "Premiere Pro"],
    thumbnail: "/projects/the_last_goodbye_thumb.png",
    video: "/projects/the_last_goodbye.mp4",
    featured: false,
    views: 17800,
    date: "2026-07-28",
    overview: "A cinematic drama short film illustrating a quiet, bitter-sweet farewell moment in a modern coffee shop. Warm ambient overhead lighting and large glass windows highlight subtle emotional micro-expressions.",
    objective: "Capture authentic human emotion, subtle facial gestures, and naturalistic restaurant lighting with generative AI cinematography.",
    workflow: "Character frames and ambient café surroundings generated in Midjourney. Smooth camera movements and facial performances rendered with Seedance & Flora AI node workflows. Mastered in DaVinci Resolve.",
    prompt: "Cinematic shot of a young man and woman sitting across a wooden table in a stylish modern café with large glass windows, coffee cups between them, solemn emotional expressions, natural ambient overhead lights, 35mm film photography style --ar 16:9",
    client: "Indie AI Film Festival",
    behindTheScenes: ["/projects/the_last_goodbye_thumb.png"],
    slug: "the-last-goodbye"
  },
  {
    id: 20,
    title: "Transit",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "An atmospheric AI short film capturing motion, reflection, and quiet transit moments in a cinematic urban journey.",
    duration: "1:35",
    tools: ["SDXL", "ComfyUI", "Seedance", "Higgsfield AI"],
    software: ["DaVinci Resolve", "After Effects"],
    thumbnail: "/projects/transit_thumb.svg",
    video: "/projects/transit_video.mp4",
    featured: false,
    views: 11200,
    date: "2026-08-01",
    overview: "Transit translates a late-night train ride into a poetic visual sequence, using AI-generated cinematography, soft neon reflections, and expressive character moments.",
    objective: "Add a moody, experiential short film to the AI Shorts section with immersive motion, city light textures, and reflective journey storytelling.",
    workflow: "Produced concept frames in SDXL, refined motion dynamics with ComfyUI, and layered cinematic pacing and color grading in DaVinci Resolve.",
    prompt: "Cinematic long shot inside a moving train at dusk, blurred city lights outside the window, a lone passenger gazing into the distance, soft neon reflections, rain on glass, filmic atmosphere --ar 16:9",
    client: "Self-Initiated",
    behindTheScenes: ["/projects/transit_thumb.svg"],
    slug: "transit"
  },
  {
    id: 21,
    title: "The Theater",
    category: "AI Short Film",
    categories: ["All", "AI Short Films"],
    description: "A theatrical AI short film capturing a grand stage, moody backlight, and the quiet tension before curtain rise.",
    duration: "1:50",
    tools: ["SDXL", "ComfyUI", "Seedance", "Midjourney"],
    software: ["DaVinci Resolve", "After Effects"],
    thumbnail: "/projects/the_theater_thumb.svg",
    video: "/projects/athe_theatre_video.mp4",
    featured: false,
    views: 12800,
    date: "2026-08-01",
    overview: "Athé Theatre is a visually rich AI short film that blends architectural theatre grandeur with intimate character emotion in a single dramatic scene.",
    objective: "Add a cinematic stage-based short film to the AI Shorts collection with theatrical lighting and immersive atmosphere.",
    workflow: "Built dramatic compositions in Midjourney, refined lighting and motion in SDXL and ComfyUI, then polished the final edit in DaVinci Resolve.",
    prompt: "Wide theatrical stage shot with ornate arches and deep shadows, a lone actor standing under a single warm spotlight, dramatic volumetric smoke, high-contrast black and white cinematic style --ar 16:9",
    client: "Self-Initiated",
    behindTheScenes: ["/projects/the_theater_thumb.svg"],
    slug: "athe-theatre"
  }
];

const categories = [
  "All",
  "Food Commercials",
  "Real Estate Commercials",
  "Automotive",
  "Corporate Films",
  "AI Short Films"
];

// Map local video filenames to their Google Drive links.
// Replace the REPLACE_WITH_ID placeholders with real Drive file IDs.
const driveLinks: Record<string, string> = {
  "ai_short_film_video.mp4": "https://drive.google.com/file/d/1HECp8fhcLmtqVkqUATtQLo41Cy8RvQwM/view",
  "sizzle_slice_pizza.mp4": "https://drive.google.com/file/d/1OjupZNLYKB-WXS1SF8LLE-4CpoN1otoM/view",
  "burger_video.mp4": "https://drive.google.com/file/d/1TZEBZh90XJVtUsr7hdIony9iQFizc8S0/view?usp=drive_link",
  "oasis_residences.mp4": "https://drive.google.com/file/d/1E-xbKzo4I35u0FnG_uZUhAkyATnS9WGB/view",
  "automotive_video.mp4": "https://drive.google.com/file/d/1C5tyM00UxKu4x-f12oG4W2c6Xr1nAoBM/view",
  "golden_samosa_ad.mp4": "https://drive.google.com/file/d/1JnLMIjydYcgEMqOQbJa_5pk6-8IwE0UF/view",
  "pocket_fm_story.mp4": "https://drive.google.com/file/d/1w2vlp2-qkWBZGJ_zCGTksiNSX5LcxCNn/view",
  "ganesh_mushak_prank.mp4": "https://drive.google.com/file/d/1IYWmMAyF3j5cf4odHKhkJxfVjX2sF00G/view",
  "honda_motorcycle.mp4": "https://drive.google.com/file/d/1lEKSl--TUKwq1vfzB_iiplESyMnlv5A4/view",
  "mahindra_thar.mp4": "https://drive.google.com/file/d/1d8LXorpxaFN0JlK7EfoBAcxUZdcMU5S5/view?usp=drive_link",
  "the_last_goodbye.mp4": "https://drive.google.com/file/d/14dRwcX1LWBBFL5xpkyhcFnt75mvcbH7T/view",
  "transit_video.mp4": "https://drive.google.com/file/d/1DhxHspSjmuEMaa81gnS5c-3bHKv8LCsA/view?usp=drive_link",
  "athe_theatre_video.mp4": "https://drive.google.com/file/d/1Uf6nqiB5FA3r8AhRVDnEt9jq2tLFep6x/view?usp=drive_link",
};

function resolveDriveLink(videoPath: string | undefined) {
  if (!videoPath) return undefined;
  const parts = videoPath.split("/");
  const name = parts[parts.length - 1];
  return driveLinks[name] || undefined;
}

const sortOptions = [
  { id: "Featured", label: "Featured" },
  { id: "Newest", label: "Newest" },
  { id: "Most Viewed", label: "Most Viewed" },
  { id: "Commercials", label: "Commercials First" },
  { id: "Animation", label: "Animation First" }
];

export default function Projects(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Featured");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isMounted = useIsMounted();

  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${(i * 13 + 7) % 100}%`,
      top: `${(i * 19 + 11) % 100}%`,
      duration: 8 + ((i * 7) % 10),
      delay: (i * 3) % 5,
    }));
  }, []);


  // Keyboard navigation for closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  // Filter and sort projects
  const filteredAndSortedProjects = useMemo(() => {
    let result = [...projectsData];

    // 1. Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(project => project.categories.includes(selectedCategory));
    }

    // 2. Filter by search query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        project =>
          project.title.toLowerCase().includes(q) ||
          project.category.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.tools.some(t => t.toLowerCase().includes(q)) ||
          project.software.some(s => s.toLowerCase().includes(q))
      );
    }

    // 3. Sort projects
    result.sort((a, b) => {
      if (sortBy === "Newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === "Most Viewed") {
        return b.views - a.views;
      }
      if (sortBy === "Commercials") {
        const isAComm = a.categories.some(c => c.includes("Commercial") || c.includes("Ad"));
        const isBComm = b.categories.some(c => c.includes("Commercial") || c.includes("Ad"));
        if (isAComm && !isBComm) return -1;
        if (!isAComm && isBComm) return 1;
        return b.views - a.views; // tie breaker
      }
      if (sortBy === "Animation") {
        const isAAnim = a.categories.some(c => c.includes("Animation") || c.includes("Style") || c.includes("3D"));
        const isBAnim = b.categories.some(c => c.includes("Animation") || c.includes("Style") || c.includes("3D"));
        if (isAAnim && !isBAnim) return -1;
        if (!isAAnim && isBAnim) return 1;
        return b.views - a.views; // tie breaker
      }
      // "Featured"
      const featA = a.featured ? 1 : 0;
      const featB = b.featured ? 1 : 0;
      if (featA !== featB) return featB - featA;
      return b.views - a.views; // tie breaker
    });

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  // Grab the featured project (or first project) for the Hero presentation
  const featuredProject = useMemo(() => {
    return projectsData.find(p => p.featured) || projectsData[0];
  }, []);

  // Filter projects for grid (exclude featured project to avoid redundancy, unless filtered)
  const gridProjects = useMemo(() => {
    // If we have a category/search active, show all matches in the grid.
    // If not, we can exclude the featured project from the grid to keep layout diverse.
    if (selectedCategory !== "All" || searchQuery.trim() !== "") {
      return filteredAndSortedProjects;
    }
    return filteredAndSortedProjects.filter(p => p.id !== featuredProject.id);
  }, [filteredAndSortedProjects, selectedCategory, searchQuery, featuredProject]);

  return (
    <section 
      id="projects" 
      className="py-32 px-4 md:px-8 xl:px-12 relative bg-[#0b0314] overflow-hidden min-h-screen text-white select-none"
    >
      {/* 1. Cinematic Background Gradient & Grain */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08020f] via-[#120724] to-[#040108] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-grain opacity-[0.015]" />
      
      {/* Moving Ambient Light Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 -left-1/4 w-[50vw] h-[50vw] rounded-full bg-purple-900/10 blur-[130px]"
        />
        <motion.div 
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 80, -60, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 -right-1/4 w-[45vw] h-[45vw] rounded-full bg-indigo-900/10 blur-[130px]"
        />
      </div>

      {/* Floating Particle System */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {isMounted && particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute w-[2px] h-[2px] bg-purple-400/40 rounded-full"
            style={{
              left: p.left,
              top: p.top,
            }}
            animate={{
              y: [-20, -120],
              opacity: [0, 0.8, 0],
              scale: [0.8, 1.5, 0.8]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Studio Showcase
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-purple-200"
          >
            AI Cinematic Portfolio
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 max-w-3xl mx-auto text-lg md:text-xl font-light leading-relaxed"
          >
            Explore my AI-generated films, commercials, cinematic storytelling, and visual experiments across multiple industries and artistic styles.
          </motion.p>
        </div>

        {/* ================= FEATURED PROJECT HERO ================= */}
        {selectedCategory === "All" && searchQuery === "" && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-24"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-md shadow-[0_30px_60px_rgba(0,0,0,0.7)] group">
              {/* Background Thumbnail (replaces embedded autoplay video) */}
              <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                <Image
                  src={featuredProject.thumbnail}
                  alt={featuredProject.title}
                  fill
                  className="w-full h-full object-cover scale-102 filter brightness-[0.4] transition-all duration-700 group-hover:scale-105"
                />
                {/* Premium gradient overlays to make text highly readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0314] via-transparent to-black/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
              </div>

              {/* Grid content inside Hero */}
              <div className="relative min-h-[550px] md:min-h-[650px] flex items-end p-8 md:p-16 z-10">
                <div className="max-w-2xl">
                  {/* Category Badge & Duration */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3.5 py-1 rounded-full bg-purple-600 text-white text-xs font-semibold uppercase tracking-wider shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                      {featuredProject.category}
                    </span>
                    <span className="text-white/40 text-xs">|</span>
                    <div className="flex items-center gap-1.5 text-white/70 text-xs font-medium bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredProject.duration}
                    </div>
                    <span className="text-white/40 text-xs">|</span>
                    <span className="text-purple-300 text-xs font-semibold tracking-wider uppercase">FEATURED WORK</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-sm">
                    {featuredProject.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/80 text-lg md:text-xl font-light mb-8 leading-relaxed">
                    {featuredProject.description}
                  </p>

                  {/* Tools / Software */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredProject.tools.map(tool => (
                      <span key={tool} className="text-xs font-mono text-purple-300 bg-purple-950/50 border border-purple-500/20 px-3 py-1 rounded-md">
                        {tool}
                      </span>
                    ))}
                    {featuredProject.software.map(sw => (
                      <span key={sw} className="text-xs font-mono text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-md">
                        {sw}
                      </span>
                    ))}
                  </div>

                  {/* Action Row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => {
                        const link = resolveDriveLink(featuredProject.video);
                        if (link) window.open(link, "_blank", "noopener,noreferrer");
                        else window.open(featuredProject.video, "_blank", "noopener,noreferrer");
                      }}
                      className="inline-flex items-center justify-center gap-2 text-black bg-white hover:bg-white/90 text-base font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_20px_rgba(255,255,255,0.15)] cursor-pointer"
                    >
                      Watch Film
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= CATEGORIES & SEARCH & SORT TOOLBAR ================= */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-white/10 pb-8">
            
            {/* Horizontal Scrollable Categories */}
            <div className="w-full lg:max-w-[70%] overflow-x-auto scrollbar-none -mx-4 px-4 lg:mx-0 lg:px-0">
              <div className="flex items-center gap-2.5 pb-2 lg:pb-0 whitespace-nowrap">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer backdrop-blur-[12px] ${
                        isActive 
                          ? "text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]" 
                          : "text-white/60 hover:text-white bg-white/5 border border-white/5 hover:border-white/10"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeCategory"
                          className="absolute inset-0 bg-purple-600 rounded-full -z-10"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search and Sort Control Block */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              {/* Search Field */}
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search title, tool, style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-purple-500/50 rounded-full py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/40 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-purple-500/20 shadow-inner"
                />
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-white/40" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-3 text-white/40 hover:text-white"
                    title="Clear search"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 w-full sm:w-auto justify-between sm:justify-start">
                <SlidersHorizontal className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-white/40 uppercase font-bold tracking-wider">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none text-sm text-white font-medium focus:outline-none cursor-pointer pr-2"
                  title="Sort projects"
                  aria-label="Sort projects"
                >
                  {sortOptions.map(opt => (
                    <option key={opt.id} value={opt.id} className="bg-[#120724] text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* ================= VIDEOS GRID ================= */}
        {gridProjects.length === 0 ? (
          <div className="text-center py-20 border border-white/5 rounded-3xl bg-white/5 backdrop-blur-sm">
            <Film className="w-12 h-12 mx-auto text-white/20 mb-4" />
            <h4 className="text-xl font-bold text-white mb-2">No projects found</h4>
            <p className="text-white/40 max-w-sm mx-auto text-sm">
              Try adjusting your search query or selecting another filmmaking category.
            </p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
                {gridProjects.map((project, index) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onCardClick={() => {
                      const link = resolveDriveLink(project.video);
                      if (link) window.open(link, "_blank", "noopener,noreferrer");
                      else window.open(project.video, "_blank", "noopener,noreferrer");
                    }}
                    onOpenDetails={() => setSelectedProject(project)}
                    index={index}
                  />
                ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* ================= PREMIUM FULLSCREEN DETAILS MODAL ================= */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop Blur Layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-2xl"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-6xl bg-gradient-to-br from-[#120724] to-[#08020f] border border-white/10 rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] z-10 flex flex-col my-8 max-h-[90vh]"
            >
              
              {/* Header Bar */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-20">
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-900/60 text-purple-300 text-xxs font-bold uppercase tracking-wider border border-purple-500/20">
                      {selectedProject.category}
                    </span>
                    <span className="text-white/30 text-xs">•</span>
                    <div className="flex items-center gap-1 text-white/50 text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      {selectedProject.duration}
                    </div>
                  </div>
                  <h4 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    {selectedProject.title}
                  </h4>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                  title="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 p-6 md:p-10 space-y-8 scrollbar-thin">
                
                  {/* 1. Large Thumbnail leading to Drive (embedded players removed) */}
                  <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-black border border-white/5 relative group/player shadow-2xl">
                    <button
                      onClick={() => {
                        const link = resolveDriveLink(selectedProject.video);
                        if (link) window.open(link, "_blank", "noopener,noreferrer");
                        else window.open(selectedProject.video, "_blank", "noopener,noreferrer");
                      }}
                      className="absolute inset-0 w-full h-full bg-transparent"
                      aria-label="Open video in new tab"
                    />
                    <Image
                      src={selectedProject.thumbnail}
                      alt={selectedProject.title}
                      fill
                      className="object-contain"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-lg">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                {/* Tab Layout Container */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
                  
                  {/* Left Main Content */}
                  <div className="lg:col-span-8 space-y-8">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h5 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                          <Info className="w-5 h-5 text-purple-400" />
                          Project Overview
                        </h5>
                        <p className="text-white/70 leading-relaxed font-light">
                          {selectedProject.overview}
                        </p>
                      </div>

                      <div>
                        <h5 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-purple-400" />
                          Creative Objective
                        </h5>
                        <p className="text-white/70 leading-relaxed font-light">
                          {selectedProject.objective}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Sidebar Metadata */}
                  <div className="lg:col-span-4 space-y-6 bg-white/5 border border-white/5 rounded-2xl p-6">
                    <h5 className="text-sm font-bold text-white/50 uppercase tracking-widest border-b border-white/5 pb-3">
                      Project Details
                    </h5>

                    <div className="space-y-4">
                      {selectedProject.client && (
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex items-center gap-2 text-white/60 text-sm">
                            <User className="w-4 h-4 text-purple-400" />
                            <span>Client:</span>
                          </div>
                          <span className="text-white text-sm font-medium text-right">{selectedProject.client}</span>
                        </div>
                      )}

                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center gap-2 text-white/60 text-sm">
                          <Calendar className="w-4 h-4 text-purple-400" />
                          <span>Release Date:</span>
                        </div>
                        <span className="text-white text-sm font-medium text-right">
                          {new Date(selectedProject.date).toLocaleDateString("en-US", { year: "numeric", month: "long" })}
                        </span>
                      </div>

                      <div className="border-t border-white/5 pt-4">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                          <Folder className="w-4 h-4 text-purple-400" />
                          <span>AI Tools & Generators:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.tools.map(tool => (
                            <span key={tool} className="text-xxs font-mono text-purple-300 bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-white/5 pt-4">
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                          <Wrench className="w-4 h-4 text-purple-400" />
                          <span>Editing & Compositing:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.software.map(sw => (
                            <span key={sw} className="text-xxs font-mono text-white/70 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                              {sw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

/* ================= COMPACT AND INTERACTIVE PROJECT CARD ================= */
interface ProjectCardProps {
  project: Project;
  onCardClick: () => void; // opens Drive link in new tab
  onOpenDetails: () => void; // opens details modal
  index: number;
}

function ProjectCard({ project, onCardClick, onOpenDetails, index }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col bg-[#140b24]/40 border border-white/5 rounded-2xl overflow-hidden hover:bg-[#1c1130]/60 hover:shadow-[0_15px_35px_rgba(168,85,247,0.15)] hover:border-purple-500/20 hover:-translate-y-2 transition-all duration-300 w-full"
    >
      
      {/* Cinematic Thumbnail Area */}
      <div 
        onClick={(e) => { e.stopPropagation(); onCardClick(); }}
        className="relative aspect-[16/9] w-full overflow-hidden bg-black/60 cursor-pointer"
      >
        {/* Main image - zoom in slightly on hover */}
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />

          {/* Hover state keeps the thumbnail and play affordance; embedded preview removed */}
          <div className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0 pointer-events-none"}`} />

        {/* Gradient Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

        {/* Play Icon Fade In */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>

        {/* Floating Category Badge & Duration */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[#be9ff2] text-[10px] font-semibold uppercase tracking-wider border border-white/10">
            {project.category}
          </span>
        </div>

        {/* Floating Duration in bottom-right */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 text-white/80 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] border border-white/10">
          <Clock className="w-3 h-3" />
          <span>{project.duration}</span>
        </div>
      </div>

      {/* Info Details Area */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h4 
            onClick={(e) => { e.stopPropagation(); onOpenDetails(); }}
            className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-purple-300 transition-colors cursor-pointer"
          >
            {project.title}
          </h4>
          
          <p className="text-white/60 text-xs font-light leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Software & Tools row */}
        <div className="flex flex-wrap gap-1.5 mb-5 overflow-hidden h-[24px]">
          {project.tools.slice(0, 2).map(tool => (
            <span key={tool} className="text-[10px] font-mono text-purple-300 bg-purple-950/40 border border-purple-500/10 px-2 py-0.5 rounded">
              {tool}
            </span>
          ))}
          {project.tools.length > 2 && (
            <span className="text-[9px] text-white/40 font-mono self-center">+{project.tools.length - 2} more</span>
          )}
        </div>

        {/* Action Row Links */}
        <div 
          onClick={(e) => { e.stopPropagation(); onCardClick(); }}
          className="flex items-center justify-between pt-4 border-t border-white/5 text-xs font-medium text-white/60 hover:text-purple-300 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1">
            Watch Film
          </span>
          <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

    </motion.div>
  );
}