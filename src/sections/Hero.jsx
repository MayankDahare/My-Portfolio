import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import mayank from "../assets/mayank.png";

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
        {/* RIGHT IMAGE */}
<motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="
    relative
    w-full
    h-[400px] sm:h-[500px] md:h-[600px]
    flex items-end justify-end
  "
>

  {/* IMAGE */}
  <img
    src={mayank}
    alt="Mayank"
    className="
      h-full
      object-contain
      select-none
      pointer-events-none
    "
  />

  {/* 🔥 LEFT FADE (BLEND WITH BG) */}
  <div className="
    absolute inset-0
    bg-gradient-to-r  to-transparent
  "></div>

  {/* 🔥 BOTTOM FADE */}
  <div className="
    absolute bottom-0 left-0 w-full h-[30%]
    bg-gradient-to-t from-black to-transparent
  "></div>

</motion.div>

      </div>
    </section>
  );
};

export default Hero;