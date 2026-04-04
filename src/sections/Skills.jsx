import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = {
  // SAME DATA (no change)
};

const Skills = () => {
  const [active, setActive] = useState("Frontend");

  const handleTab = (cat) => {
    if (active === cat) return;
    setActive(cat);
  };

  return (
    <section id="skills" className="bg-black text-white px-6 py-5 relative overflow-hidden">

      {/* BG */}
      <div className="absolute left-0 top-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-green-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto text-center">

        {/* HEAD */}
        <div className="inline-block px-6 py-2 rounded-full bg-green-500/20 text-green-300 text-lg mb-6">
          TECH STACK
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-10">
          Technologies Behind My Work
        </h2>

        {/* 🔥 TABS FIX */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              onClick={() => handleTab(cat)}
              className={`px-4 py-2 rounded-lg border text-sm transition active:scale-95 ${
                active === cat
                  ? "bg-green-500 text-black border-green-500"
                  : "border-white/20 text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* CARD */}
        <div className="border border-white/10 rounded-2xl p-6 sm:p-10 bg-white/5 backdrop-blur-lg">

          <h3 className="text-lg mb-8 tracking-wide">
            TOOLS AND TECHNOLOGIES
          </h3>

          {/* 🔥 MAIN FIX */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active + "-skills"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="
                grid
                grid-cols-2
                sm:grid-cols-3
                md:grid-cols-[repeat(auto-fit,minmax(160px,200px))]
                justify-center
                gap-5
              "
            >

              {categories[active].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="
                    p-5 rounded-xl
                    border border-white/10
                    bg-black
                    flex flex-col items-center justify-center
                    relative overflow-hidden
                    group
                  "
                >

                  {/* glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-green-500/10 transition"></div>

                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-12 h-12 mb-3 group-hover:scale-110 transition"
                  />

                  <p className="text-xs sm:text-sm text-gray-300 text-center">
                    {item.name}
                  </p>

                </motion.div>
              ))}

            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default Skills;