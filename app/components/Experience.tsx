interface ExperienceItem {
  id: number;
  title: string;
  role: string;
  date: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: "AI Creative Director & GenAI Artist",
    role: "Freelance",
    date: "2024 – Present",
    description:
      "Leading cinematic AI creative direction, image-to-video pipelines, and node-based workflows (ComfyUI & Flora AI). Developing robust character consistency systems and establishing advanced SDXL, Midjourney, Higgsfield AI, and Seedance production pipelines.",
  },
  {
    id: 2,
    title: "Node-Based AI Animation Project",
    role: "AI Lead & Director",
    date: "Current",
    description:
      "Directing AI-assisted animations and character series using ComfyUI pipelines and Flora AI node workflows, focusing on vibrant character consistency and cinematic environment synthesis.",
  },
  {
    id: 3,
    title: "Fandom wire",
    role: "research and content analyst",
    date: "2023 – 2024",
    description:
      "Analyzed large datasets of market trends and user behaviour to identify growth opportunities and inform content strategy",
  },
  {
    id: 4,
    title: "UI/UX & AI Product Designer",
    role: "ValueKare Technologies",
    date: "2025 – Present",
    description:
      "Managing UI design, grid layouts, and visual hierarchy, bringing a refined AI creative vision and artistic eye to digital product interfaces.",
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0B0314] relative border-t border-b border-white/5">
      <div className="container mx-auto max-w-5xl relative z-10">

        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 text-center tracking-tight">
          Professional <span className="text-purple-400">Experience</span>
        </h2>
        <p className="text-center text-white/60 max-w-2xl mx-auto mb-16 text-lg">
          My journey through generative AI creation, UI design, and cinematic storytelling.
        </p>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/5 hover:border-purple-500/30 hover:bg-white/10 transition-all duration-300 overflow-hidden"
            >
              {/* Highlight gradient */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h3 className="text-2xl font-bold text-white">
                      {exp.title}
                    </h3>
                    <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    <span className="text-purple-300 font-medium tracking-wide">
                      {exp.role}
                    </span>
                  </div>
                  <p className="text-white/70 leading-relaxed max-w-3xl mt-4 text-lg">
                    {exp.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-purple-900/30 border border-purple-500/20 text-purple-200 text-sm font-mono tracking-wide">
                    {exp.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}