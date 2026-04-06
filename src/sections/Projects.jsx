import { motion } from "framer-motion";
import cardBg from "../assets/card-bg.png";

const projects = [
  {
    title: "AI SaaS Platform",
    desc: "A production-ready AI platform with authentication, dashboards, and real-time API integrations.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    title: "E-Commerce System",
    desc: "Full-scale MERN ecommerce system with payment integration, admin panel, and optimized performance.",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    title: "Developer Portfolio System",
    desc: "Advanced portfolio system with animations, CMS-like control, and performance-focused UI.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-black text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-24">
          <h2 className="
            text-5xl sm:text-6xl md:text-7xl font-extrabold
            bg-gradient-to-r from-green-400 via-green-500 to-green-600
            bg-clip-text text-transparent
          ">
            Build Real Products
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            That Actually Matter To The World
          </p>
        </div>

        {/* PROJECTS */}
        <div className="space-y-32">

          {projects.map((project, i) => {
            const reverse = i % 2 !== 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover="hover"
                className="
                  relative rounded-[30px] overflow-hidden group
                  cursor-pointer
                "
              >

                {/* BACKGROUND */}
                <motion.img
                  src={cardBg}
                  alt="card bg"
                  className="absolute inset-0 w-full h-full object-cover"
                  variants={{
                    hover: { scale: 1.05 }
                  }}
                  transition={{ duration: 0.6 }}
                />

                {/* OVERLAY */}
                <motion.div
                  className="absolute inset-0 bg-black/40"
                  variants={{
                    hover: { backgroundColor: "rgba(0,0,0,0.2)" }
                  }}
                  transition={{ duration: 0.4 }}
                />

                {/* GLOW EFFECT */}
                <motion.div
                  className="
                    absolute inset-0 opacity-0
                    bg-gradient-to-r from-green-500/10 via-transparent to-green-500/10
                  "
                  variants={{
                    hover: { opacity: 1 }
                  }}
                  transition={{ duration: 0.5 }}
                />

                {/* CONTENT */}
                <div className={`
                  relative z-10
                  flex flex-col md:flex-row
                  p-6 sm:p-10
                  gap-8 items-center
                  ${reverse ? "md:flex-row-reverse" : ""}
                `}>

                  {/* IMAGE */}
                  <motion.div
                    className="md:w-1/2 w-full"
                    variants={{
                      hover: { scale: 1.05, rotate: 1 }
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <img
                      src={project.img}
                      alt={project.title}
                      className="rounded-2xl w-full object-cover shadow-xl"
                    />
                  </motion.div>

                  {/* TEXT */}
                  <motion.div
                    className="md:w-1/2 w-full space-y-5 text-white"
                    variants={{
                      hover: { x: 10 }
                    }}
                    transition={{ duration: 0.4 }}
                  >

                    <h3 className="text-2xl sm:text-3xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="text-white/80">
                      {project.desc}
                    </p>

                    <div className="flex gap-4 flex-wrap">
                      <button className="
                        px-6 py-2
                        bg-green-500
                        rounded-lg
                        hover:bg-green-400
                        transition
                      ">
                        Live Preview →
                      </button>

                      <button className="
                        px-6 py-2
                        border border-white/30
                        rounded-lg
                        hover:bg-white/10
                        transition
                      ">
                        GitHub Repo
                      </button>
                    </div>

                  </motion.div>

                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Projects;