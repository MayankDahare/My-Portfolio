import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-black text-white flex items-center px-6 pt-24 relative overflow-hidden">

      {/* Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT SIDE */}
        <div className="space-y-6">

  {/* BIG NAME (Right-facing layout) */}
  <h1 className="
    text-5xl sm:text-7xl md:text-[90px] lg:text-[110px]
    font-bold leading-[0.9]
    tracking-tight
  ">
    <span className="block text-white">MAYANK</span>
    <span className="block text-green-400">DAHARE</span>
  </h1>

  {/* Headline */}
  <h2 className="text-lg sm:text-xl md:text-2xl text-gray-300 font-medium max-w-xl">
    Building Scalable Full Stack & AI Powered Applications
  </h2>

  {/* Description */}
  <p className="text-gray-400 max-w-lg">
    I create real-world digital products using MERN, modern architecture, and AI integrations with a strong focus on performance and user experience.
  </p>

  {/* Buttons */}
  <div className="flex flex-wrap gap-4 pt-2">
    <button  className="px-6 py-3 bg-green-500 rounded-full font-medium hover:bg-green-400 transition">
      View Projects →
    </button>

    <button className="px-6 py-3 border border-white/20 rounded-full hover:bg-white/10 transition">
      Download Resume
    </button>
  </div>

</div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            p-6 rounded-2xl
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            shadow-lg shadow-black/30
          "
        >

          {/* Skills */}
          <div className="flex flex-wrap gap-3 mb-6">
            {["MERN", "Gen AI", "Full Stack", "Microservices"].map((item) => (
              <span
                key={item}
                className="px-4 py-1 text-sm rounded-full bg-white/10 border border-white/20"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold mb-4">
            Focused on building real, scalable systems
          </h3>

          {/* Points */}
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>✔ Clean architecture & performance</li>
            <li>✔ Backend APIs & integrations</li>
            <li>✔ Modern UI with smooth animations</li>
            <li>✔ AI-powered features</li>
          </ul>

          {/* Extra */}
          <div className="mt-4 text-sm text-gray-500">
            <p>Projects: 5+</p>
            <p>Stack: MongoDB, Express, React, Node</p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;