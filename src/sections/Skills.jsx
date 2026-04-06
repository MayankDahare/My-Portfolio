import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = {
  Frontend: [
    { name: "React.js", img: "https://skillicons.dev/icons?i=react" },
    { name: "Redux Toolkit", img: "https://img.icons8.com/color/96/redux.png" },
    { name: "Context API", img: "https://img.icons8.com/color/96/react-native.png" },
    { name: "Custom Hooks", img: "https://img.icons8.com/color/96/code.png" },
    { name: "API Integration", img: "https://img.icons8.com/color/96/api-settings.png" },
    { name: "React Optimization", img: "https://img.icons8.com/color/96/performance.png" },
    { name: "Tailwind CSS", img: "https://skillicons.dev/icons?i=tailwind" },
    { name: "HTML5", img: "https://skillicons.dev/icons?i=html" },
    { name: "CSS3", img: "https://skillicons.dev/icons?i=css" },
    { name: "Shadcn UI", img: "https://img.icons8.com/fluency/96/design.png" },
  ],
  Backend: [
    { name: "Node.js", img: "https://skillicons.dev/icons?i=nodejs" },
    { name: "Express.js", img: "https://skillicons.dev/icons?i=express" },
    { name: "MongoDB", img: "https://skillicons.dev/icons?i=mongodb" },
    { name: "REST APIs", img: "https://img.icons8.com/color/96/api.png" },
    { name: "Authentication (JWT)", img: "https://img.icons8.com/color/96/lock--v1.png" },
    { name: "API Integration", img: "https://img.icons8.com/color/96/api-settings.png" },
    { name: "Database Design", img: "https://img.icons8.com/color/96/database.png" },
    { name: "Middleware", img: "https://img.icons8.com/color/96/network.png" },
    { name: "Error Handling", img: "https://img.icons8.com/color/96/error.png" },
  ],
  "AI Engineering": [
    { name: "Vector DB", img: "https://img.icons8.com/color/96/network.png" },
    { name: "RAG System", img: "https://img.icons8.com/color/96/database.png" },
    { name: "LLM APIs", img: "https://img.icons8.com/color/96/artificial-intelligence.png" },
    { name: "Prompt Engineering", img: "https://img.icons8.com/color/96/cloud.png" },
  ],
  Infrastructure: [
    { name: "Docker", img: "https://skillicons.dev/icons?i=docker" },
    { name: "Redis", img: "https://skillicons.dev/icons?i=redis" },
  ],
  "Engineering Skills": [
    { name: "System Design", img: "https://img.icons8.com/color/96/blueprint.png" },
    { name: "Microservices Architecture", img: "https://img.icons8.com/color/96/network.png" },
    { name: "Scalable Architecture", img: "https://img.icons8.com/color/96/flow-chart.png" },
    { name: "API Design", img: "https://img.icons8.com/color/96/api.png" },
    { name: "Caching (Redis)", img: "https://skillicons.dev/icons?i=redis" },
    { name: "Load Handling", img: "https://img.icons8.com/color/96/speed.png" },
  ],
};

const Skills = () => {
  const [active, setActive] = useState("Frontend");
  const [openMobile, setOpenMobile] = useState("Frontend");

  return (
    <section id="skills" className="bg-black text-white px-6 py-5 relative overflow-hidden">

      {/* BG */}
      <div className="absolute left-0 top-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto text-center"
      >

        {/* HEAD */}
        <div className="inline-block px-6 py-2 rounded-full bg-green-500/20 text-green-300 text-lg mb-6">
          TECH STACK
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-10">
          Technologies Behind My Work
        </h2>

        {/* ✅ DESKTOP TABS (UNCHANGED) */}
        <div className="hidden sm:flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-xl border text-sm transition ${
                active === cat
                  ? "bg-green-500 text-black border-green-500"
                  : "border-white/20 text-white hover:border-green-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ✅ MOBILE ACCORDION */}
        <div className="sm:hidden space-y-4 mb-8">

          {Object.keys(categories).map((cat) => {
            const isOpen = openMobile === cat;

            return (
              <div key={cat} className="border border-white/10 rounded-xl overflow-hidden">

                {/* HEADER */}
                <button
                  onClick={() => setOpenMobile(isOpen ? null : cat)}
                  className={`w-full px-5 py-3 flex justify-between items-center text-left text-sm ${
                    isOpen ? "bg-green-500 text-black" : "bg-white/5 text-white"
                  }`}
                >
                  {cat}
                  <span className={`transition ${isOpen ? "rotate-180" : ""}`}>
                    ⌃
                  </span>
                </button>

                {/* CONTENT */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 grid grid-cols-2 gap-4 bg-black">

                        {categories[cat].map((item) => (
                          <div
                            key={item.name}
                            className="p-4 rounded-xl border border-white/10 bg-black flex flex-col items-center"
                          >
                            <img src={item.img} className="w-10 h-10 mb-2" />
                            <p className="text-xs text-gray-300 text-center">
                              {item.name}
                            </p>
                          </div>
                        ))}

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}

        </div>

        {/* ✅ DESKTOP GRID (UNCHANGED) */}
        <div className="hidden sm:block border border-white/10 rounded-2xl p-6 sm:p-10 bg-white/5 backdrop-blur-lg">

          <h3 className="text-lg mb-8 tracking-wide">
            TOOLS AND TECHNOLOGIES
          </h3>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-[repeat(auto-fit,minmax(160px,200px))] justify-center gap-6"
            >

              {categories[active].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 rounded-xl border border-white/10 bg-black flex flex-col items-center"
                >
                  <img src={item.img} className="w-14 h-14 mb-4" />
                  <p className="text-sm text-gray-300">{item.name}</p>
                </motion.div>
              ))}

            </motion.div>
          </AnimatePresence>

        </div>

      </motion.div>
    </section>
  );
};

export default Skills;