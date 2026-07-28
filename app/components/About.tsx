import TiltCard from "./TiltCard";

const toolsAndTech = [
  { name: "ComfyUI", description: "Node-Based Workflows & Custom Pipelines", category: "Node Architecture" },
  { name: "Flora AI", description: "Node-Based Creative Workflow & Generation", category: "Node Architecture" },
  { name: "Midjourney", description: "Midjourney Concept Design & Stylized Art", category: "Concept Design" },
  { name: "SDXL", description: "SDXL Workflow Development & Fine-Tuning", category: "Diffusion Models" },
  { name: "Higgsfield AI", description: "Cinematic Motion & Camera Direction", category: "Video Synthesis" },
  { name: "Seedance", description: "Generative Video & Character Animation", category: "Image-to-Video" },
];

const keySkills = [
  "AI Creative Direction",
  "Generative AI",
  "Image-to-Video Pipelines",
  "Cinematic AI Production",
  "Prompt Engineering",
  "Character Consistency Workflows",
  "Node-Based AI Workflows",
  "SDXL Workflow Development",
  "ComfyUI Pipelines",
  "Midjourney Concept Design",
  "Higgsfield AI",
  "Seedance",
  "Flora AI"
];

export default function About(): React.JSX.Element {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden bg-[#110720]">
      {/* Cinematic glows */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto max-w-5xl relative z-10">
        
        {/* About Bio Card */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 tracking-tight">
            About <span className="text-purple-400">Me</span>
          </h2>
          <TiltCard className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] relative">
            <div className="absolute -top-5 -left-5 w-10 h-10 border-t-2 border-l-2 border-purple-500 rounded-tl-xl" style={{ transform: "translateZ(30px)" }}></div>
            <div className="absolute -bottom-5 -right-5 w-10 h-10 border-b-2 border-r-2 border-purple-500 rounded-br-xl" style={{ transform: "translateZ(30px)" }}></div>
            
            <p className="text-xl lg:text-2xl leading-relaxed text-white/90 font-light text-left md:text-center relative z-10" style={{ transform: "translateZ(40px)" }}>
              I am an <strong className="text-white font-semibold">AI Creative Director & GenAI Artist</strong> specializing in cinematic visual creation, image-to-video pipelines, and node-based AI workflows.
              <br/><br/>
              Focused on building story-driven scenes with strong composition, lighting, and character consistency. Experienced in translating creative concepts into high-quality visual productions using ComfyUI pipelines, Flora AI, SDXL, Midjourney, Higgsfield AI, and Seedance.
            </p>
          </TiltCard>
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">
              Skills & <span className="text-purple-400">Expertise</span>
            </h3>
            <p className="text-white/60 text-sm">
              Core competencies driving cinematic AI creative direction and node-based production.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center max-w-4xl mx-auto">
            {keySkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-purple-950/40 border border-purple-500/30 rounded-full text-purple-200 text-xs md:text-sm font-medium tracking-wide shadow-md hover:bg-purple-900/50 hover:border-purple-400 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Tools & Technologies Showcase Grid */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">
              Tools & <span className="text-purple-400">Technologies</span>
            </h3>
            <p className="text-white/60 max-w-xl mx-auto text-base">
              My core toolkit powered by node-based architectures, SDXL workflows, and AI video synthesis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolsAndTech.map((tool) => (
              <div
                key={tool.name}
                className="group relative bg-white/5 backdrop-blur-md border border-white/10 hover:border-purple-500/40 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(168,85,247,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 bg-purple-950/60 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
                      {tool.category}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors mb-1">
                    {tool.name}
                  </h4>
                  <p className="text-white/60 text-xs font-light leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
