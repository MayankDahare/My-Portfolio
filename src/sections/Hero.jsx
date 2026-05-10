import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import mayank from "../assets/mayank.png";

const Hero = () => {
  const textRef = useRef(null);
  const maskRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth < 768) return; // ❌ disable on mobile

    const container = textRef.current;
    const mask = maskRef.current;

    if (!container || !mask) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const speed = 0.08;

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
    <section className="min-h-screen bg-black text-white px-6 pt-24 relative overflow-hidden">

      {/* BG */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 blur-[120px] rounded-full"></div>

      {/* ================= MOBILE ================= */}
      <div className="md:hidden flex flex-col items-center text-center gap-6">

        {/* IMAGE FIRST */}
        <img
          src={mayank}
          alt="Mayank"
          className="h-[275px]  object-contain absolute bottom-0 left-0 w-full  bg-gradient-to-t from-blak via-black/70 to-transparent "
        />

        {/* SMOOTH FADE */}
        <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-black via-black/1 to-transparent"></div>


        {/* NAME (ONLY ONE) */}
        <h1 className="text-[56px] font-extrabold leading-[1.05] uppercase">
          MAYANK <br /> DAHARE
        </h1>

        {/* TEXT */}
        <h2 className="homesecond-heading font-bebas text-[32px] leading-[36px] sm:text-[40px] sm:leading-[44px] md:text-[56px] md:leading-[60px] tracking-wide w-full">
          <span className="block text-white">Building Scalable Full Stack</span>
          <span className="block text-[#0C98FF]">& AI Powered Applications</span>
        </h2>

        <p className="text-gray-400 text-sm leading-relaxed px-2">
          I create real-world digital products using MERN, modern architecture,
          and AI integrations with a strong focus on performance and user experience.
        </p>

        {/* BUTTON */}
        <div className="flex w-full mt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative w-full px-8 py-4 overflow-hidden rounded-full font-bold tracking-widest uppercase text-white border border-[#0C98FF]/50 hover:border-[#0C98FF] transition-all duration-300 shadow-[0_0_15px_rgba(12,152,255,0.2)] hover:shadow-[0_0_30px_rgba(12,152,255,0.5)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C98FF]/20 to-transparent group-hover:from-[#0C98FF]/40 transition-all duration-300"></div>
            <span className="relative z-10 flex items-center justify-center gap-3">
              Explore Work
              <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </motion.button>
        </div>

      </div>

      {/* ================= DESKTOP (UNCHANGED) ================= */}
      <div className="hidden md:grid max-w-7xl mx-auto w-full md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT */}
        <div className="space-y-6">

          <div ref={textRef} className="relative inline-block">

            <h1 className="
              text-[70px] sm:text-[110px] md:text-[140px] lg:text-[180px]
              font-extrabold leading-[0.85] tracking-tight uppercase
            ">
              <span className="block stroke-text">MAYANK</span>
              <span className="block stroke-text">DAHARE</span>
            </h1>

            <h1
              ref={maskRef}
              className="
                absolute top-0 left-0 w-full h-full pointer-events-none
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

          <h2 className="text-[32px] leading-[36px] sm:text-[40px] sm:leading-[44px] md:text-[56px] md:leading-[60px] font-bebas tracking-wide max-w-2xl">
            <span className="block text-white">Building Scalable Full Stack</span>
            <span className="block text-[#0C98FF]">& AI Powered Applications</span>
          </h2>

          <p className="text-gray-400 max-w-lg">
            I create real-world digital products using MERN, modern architecture,
            and AI integrations with a strong focus on performance and user experience.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 overflow-hidden rounded-full font-bold tracking-widest uppercase text-white border border-[#0C98FF]/50 hover:border-[#0C98FF] transition-all duration-300 shadow-[0_0_20px_rgba(12,152,255,0.2)] hover:shadow-[0_0_40px_rgba(12,152,255,0.6)] bg-black/20 backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#0C98FF]/20 via-[#0C98FF]/10 to-transparent group-hover:from-[#0C98FF]/50 transition-all duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-[#0C98FF] to-cyan-400 opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500"></div>
              <span className="relative z-10 flex items-center justify-center gap-3">
                Explore Work
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </span>
            </motion.button>
          </div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative w-full h-[600px] flex items-end justify-end"
        >
          <img src={mayank} className="h-full object-contain" />

          {/* SMOOTH FADE */}
          <div className="absolute bottom-0 left-0 w-full h-[45%] bg-gradient-to-t from-black via-black/1 to-transparent"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;