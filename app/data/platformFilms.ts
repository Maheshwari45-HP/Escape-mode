export interface PlatformFilmProject {
  id: number;
  slug: string;
  title: string;
  category: string;
  categories: string[];
  description: string;
  duration: string;
  platform: string;
  capabilities: string[];
  video: string;
  poster: string;
  aspectRatio: string;
  detailPath: string;
}

export const platformFilmsCategory = "AI PLATFORM & PRODUCT FILMS";

export const platformFilmsDescription =
  "Exploring the intersection of artificial intelligence, creative technology and visual storytelling through cinematic product and platform introduction films.";

export const platformFilmProjects: PlatformFilmProject[] = [
  {
    id: 23,
    slug: "one-idea-endless-possibilities",
    title: "One Idea. Endless Possibilities.",
    category: "AI Platform Film",
    categories: ["All", "AI Platform Films"],
    duration: "30 seconds",
    platform: "LemonPeel.ai",
    description:
      "A cinematic introduction to an AI-powered creative production workflow, demonstrating how a single creative concept can evolve into multiple visual experiences through generative AI and creative execution.",
    capabilities: [
      "Creative direction",
      "AI image generation",
      "Cinematic visual storytelling",
      "Motion graphics",
      "Workflow visualization",
      "Editing and compositing",
    ],
    video: "/videos/video1.mp4",
    poster: "/videos/video1-poster.jpg",
    aspectRatio: "740 / 554",
    detailPath: "/platform-films/one-idea-endless-possibilities",
  },
  {
    id: 24,
    slug: "inside-the-ai-creative-studio",
    title: "Inside the AI Creative Studio",
    category: "AI Product Film",
    categories: ["All", "AI Product Films"],
    duration: "30 seconds",
    platform: "LemonPeel.ai",
    description:
      "A product introduction film showcasing an AI-powered creative production environment, highlighting the integration of visual generation, creative workflows and commercial content production.",
    capabilities: [
      "AI-powered video production",
      "Product storytelling",
      "Motion graphics",
      "AI visual generation",
      "Creative workflow presentation",
      "Video editing and compositing",
    ],
    video: "/videos/video2.mp4",
    poster: "/videos/video2-poster.jpg",
    aspectRatio: "740 / 554",
    detailPath: "/platform-films/inside-the-ai-creative-studio",
  },
];