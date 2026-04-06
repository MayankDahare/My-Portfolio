import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const Hero = () => {
  const textRef = useRef(null);
  const maskRef = useRef(null);

  useEffect(() => {
    const container = textRef.current;
    const mask = maskRef.current;

    if (!container || !mask) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const speed = 0.08; // smoothness

    const animate = () => {
      currentX += (mouseX - currentX) * speed;
      currentY += (mouseY - currentY) * speed;

      mask.style.webkitMaskImage = `
        radial-gradient(circle 400px at ${currentX}px ${currentY}px, white 0%, transparent 70%)
      `;

      requestAnimationFrame(animate);
    };

    animate();

    const move = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      mask.style.opacity = "1";
    };

    const leave = () => {
      mask.style.opacity = "0";
    };

    container.addEventListener("mousemove", move);
    container.addEventListener("mouseleave", leave);

    return () => {
      container.removeEventListener("mousemove", move);
      container.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center px-6 pt-24 relative overflow-hidden"
    >
      {/* BG Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT */}
        <div className="space-y-6">

          {/* 🔥 NAME */}
          <div ref={textRef} className="relative inline-block">

            {/* Stroke */}
            <h1 className="
              text-[70px] sm:text-[110px] md:text-[140px] lg:text-[180px]
              font-extrabold leading-[0.85] tracking-tight uppercase
            ">
              <span className="block stroke-text">MAYANK</span>
              <span className="block stroke-text">DAHARE</span>
            </h1>

            {/* 🔥 Smooth Reveal Layer */}
            <h1
              ref={maskRef}
              className="
                absolute top-0 left-0
                w-full h-full
                pointer-events-none
                text-[70px] sm:text-[110px] md:text-[140px] lg:text-[180px]
                font-extrabold leading-[0.85] tracking-tight uppercase
                highlight-text
              "
              style={{
                WebkitMaskImage:
                  "radial-gradient(circle 0px at 0 0, white 0%, transparent 100%)",
              }}
            >
              <span className="block">MAYANK</span>
              <span className="block">DAHARE</span>
            </h1>

          </div>

          {/* TEXT */}
          <h2 className="text-lg sm:text-xl md:text-2xl text-gray-300 font-medium max-w-xl">
            Building Scalable Full Stack & AI Powered Applications
          </h2>

          <p className="text-gray-400 max-w-lg">
            I create real-world digital products using MERN, modern architecture,
            and AI integrations with a strong focus on performance and user experience.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button className="px-6 py-3 bg-green-500 rounded-full font-medium hover:bg-green-400 transition">
              View Projects →
            </button>

            <button className="px-6 py-3 border border-white/20 rounded-full hover:bg-white/10 transition">
              Download Resume
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.5 }}
  className="
    w-full md:w-[420px]
    h-full
    md:ml-auto
    rounded-3xl
    border border-white/10
    backdrop-blur-xl
    p-6 sm:p-8
    flex flex-col justify-between
    relative overflow-hidden
  "
  style={{
    background: `
      linear-gradient(
        to bottom,
        rgba(10, 30, 20, 0.9),
        rgba(0, 0, 0, 1)
      )
    `
  }}
>

  {/* TOP BADGES */}
  <div className="flex flex-wrap gap-2 mb-5">
    {[
      "MERN STACK",
      "GEN-AI",
      "MICRO-SERVICES",
      "Certificate: Yes" 
    ].map((item) => (
      <span
        key={item}
        className="px-3 py-1 text-xs rounded-lg bg-white/10 border border-white/20 text-gray-300"
      >
        {item}
      </span>
    ))}
  </div>

  {/* TITLE */}
  <div className="mb-4">
    <h3 className="text-lg sm:text-xl font-semibold text-white">
      Build Real Products <span className="text-gray-400">(Not Just Projects)</span>
    </h3>
    <p className="text-sm text-gray-400 mt-2">
      Certification included with real-world learning experience.
    </p>
  </div>

  {/* DIVIDER */}
  <div className="flex items-center gap-3 my-4 text-gray-500 text-sm">
    <div className="flex-1 h-[1px] bg-white/10"></div>
    The Next Big Thing+
    <div className="flex-1 h-[1px] bg-white/10"></div>
  </div>

  {/* FEATURES */}
  <ul className="space-y-3 text-sm text-gray-300 mb-6">
    <li>✔ Scalable MERN Applications</li>
  <li>✔ REST APIs & Backend Architecture</li>
  <li>✔ AI Integrations (LLM, RAG, APIs)</li>
  <li>✔ Clean Code & Performance Optimization</li>
  <li>✔ Modern UI with Smooth Animations</li>
  </ul>

  {/* BUTTONS */}
  <div className="space-y-3 mt-auto">
    <button className="
      w-full py-3 rounded-xl
      bg-green-500 text-black font-medium
      hover:bg-green-400 transition
    ">
      View Projects →
    </button>

    <button className="
      w-full py-3 rounded-xl
      border border-white/20
      text-white
      hover:bg-white/10 transition
    ">
      Download Resume
    </button>
  </div>

</motion.div>

      </div>
    </section>
  );
};

export default Hero;