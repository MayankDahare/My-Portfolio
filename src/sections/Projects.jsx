import { motion } from "framer-motion";

const projects = [
  {
    title: "LUMINARY BRAND",
    desc: "An immersive brand website with WebGL backgrounds and scroll-driven storytelling that captivates users.",
    tags: ["React", "GSAP", "Three.js"],
    year: "2024",
    placeholderText: "LUMINARY",
    colorFrom: "from-cyan-900/40",
    colorTo: "to-blue-600/40"
  },
  {
    title: "AETHER DASHBOARD",
    desc: "Real-time analytics platform with micro-interactions and live data visualization for seamless insights.",
    tags: ["Vue 3", "Node.js", "Analytics"],
    year: "2024",
    placeholderText: "AETHER",
    colorFrom: "from-indigo-900/40",
    colorTo: "to-purple-600/40"
  },
  {
    title: "COSMOS 3D",
    desc: "A fully immersive 3D experience with particle systems and interactive elements showcasing creative depth.",
    tags: ["Three.js", "WebGL", "Portfolio"],
    year: "2023",
    placeholderText: "COSMOS",
    colorFrom: "from-blue-900/40",
    colorTo: "to-blue-700/40"
  },
  {
    title: "NEXUS COMMERCE",
    desc: "Award-winning e-commerce with fluid transitions and AI-powered recommendations that delight users.",
    tags: ["Next.js", "Framer", "TypeScript"],
    year: "2023",
    placeholderText: "NEXUS",
    colorFrom: "from-purple-900/40",
    colorTo: "to-fuchsia-600/40"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="bg-black text-white px-6 py-24 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div>
            <div className="flex items-center gap-4 text-cyan-400 mb-6">
              <div className="w-12 h-[2px] bg-cyan-400"></div>
              <span className="text-sm tracking-[0.2em] uppercase font-semibold">Selected Work</span>
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bebas tracking-wider leading-none">
              PROJECTS THAT<br/>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">PUSH BOUNDARIES</span>
            </h2>
          </div>

        </div>

        {/* PROJECTS LIST */}
        <div className="space-y-32">
          {projects.map((project, i) => {
            const isReverse = i % 2 !== 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`
                  flex flex-col md:flex-row items-center gap-10 md:gap-20
                  ${isReverse ? 'md:flex-row-reverse' : ''}
                `}
              >
                {/* IMAGE / PLACEHOLDER */}
                <motion.div 
                  className="w-full md:w-[60%] group cursor-pointer relative"
                  whileHover="hover"
                >
                  <motion.div 
                    className={`
                      w-full aspect-[4/3] md:aspect-[16/10] rounded-2xl md:rounded-[32px] overflow-hidden relative
                      bg-gradient-to-br ${project.colorFrom} ${project.colorTo}
                      border border-white/5 shadow-2xl flex items-center justify-center
                    `}
                    variants={{
                      hover: { scale: 1.02 }
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    {/* GLOW OVERLAY ON HOVER */}
                    <motion.div
                      className="absolute inset-0 bg-blue-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    {/* Placeholder Text inside Image */}
                    <span className="font-bebas text-5xl md:text-7xl text-white/10 tracking-[0.2em] font-bold group-hover:text-white/20 transition-colors duration-500">
                      {project.placeholderText}
                    </span>
                  </motion.div>
                </motion.div>

                {/* TEXT CONTENT */}
                <div className="w-full md:w-[40%] flex flex-col justify-center">
                  
                  {/* TAGS */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.tags.map((tag, tIndex) => (
                      <span 
                        key={tIndex} 
                        className="px-4 py-1.5 rounded-full border border-blue-500/30 text-blue-400 text-xs font-medium tracking-wide bg-blue-950/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-4xl md:text-5xl font-bebas tracking-wide mb-4">
                    {project.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                    {project.desc}
                  </p>

                  {/* BUTTONS */}
                  <div className="flex gap-4 flex-wrap mb-8">
                    <button className="px-6 py-2 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
                      Live Preview
                    </button>
                    <button className="px-6 py-2 bg-transparent text-white/70 border border-white/20 rounded-full text-sm font-medium hover:bg-white/5 hover:text-white hover:border-white/40 transition-all duration-300">
                      GitHub Repo
                    </button>
                  </div>

                  {/* FOOTER (Year & Arrow) */}
                  <motion.div 
                    className="flex items-center group cursor-pointer"
                    whileHover="hover"
                  >
                    <span className="text-sm text-gray-500 font-medium group-hover:text-white transition-colors duration-300 w-16">
                      {project.year}
                    </span>
                    <motion.div 
                      variants={{
                        hover: { x: 8 }
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-cyan-400 text-xl font-light"
                    >
                      →
                    </motion.div>
                  </motion.div>

                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;