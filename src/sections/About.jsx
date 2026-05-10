import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { FaCode, FaPaintBrush, FaRocket } from "react-icons/fa";

// Magnetic Button Component
const MagneticButton = ({ children }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };
  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };
  return (
    <motion.button
      className="relative px-8 py-4 bg-transparent border border-white/20 rounded-full font-medium text-white overflow-hidden group hover:border-cyan-500/50 transition-colors"
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

const About = () => {
  const containerRef = useRef(null);
  
  // Stagger variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="about" ref={containerRef} className="bg-black text-white px-6 py-24 min-h-screen relative overflow-hidden flex items-center">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-900/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-900/20 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 lg:gap-8 items-center relative z-10">
        
        {/* TEXT CONTENT (Left on Desktop, Stacked on Mobile/Tablet) */}
        <motion.div 
          className="flex flex-col justify-center order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 text-cyan-400 mb-6">
            <div className="w-12 h-[2px] bg-cyan-400"></div>
            <span className="text-sm tracking-[0.2em] uppercase font-semibold">Who I Am</span>
          </motion.div>

          {/* Heading */}
          <motion.h2 
            variants={itemVariants}
            className="text-6xl sm:text-7xl md:text-8xl font-bebas tracking-wider leading-[0.9] mb-8"
          >
            SHAPING <br/>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text">
              DIGITAL FUTURES
            </span>
          </motion.h2>

          {/* Paragraph */}
          <motion.p variants={itemVariants} className="text-gray-400 text-base md:text-lg leading-relaxed max-w-lg mb-10">
            I craft immersive, high-performance web experiences. Bridging the gap between award-winning design and robust engineering to build solutions that don’t just look premium—they perform flawlessly.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            <MagneticButton>
              Download CV <span className="text-cyan-400 ml-2">↓</span>
            </MagneticButton>
            <MagneticButton>
              Connect <span className="text-cyan-400 ml-2">→</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* VISUAL CONTENT (Right on Desktop, Hidden on Mobile/Tablet) */}
        <motion.div 
          className="hidden lg:flex justify-center items-center relative order-1 lg:order-2 h-[400px] lg:h-[600px]"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Abstract 3D-inspired composition */}
          <div className="relative w-full h-full max-w-[500px] max-h-[500px] flex items-center justify-center perspective-[1000px]">
            
            {/* Core Orb */}
            <motion.div
              className="absolute w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 mix-blend-screen filter blur-[2px]"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            />

            {/* Glassmorphic Layer 1 */}
            <motion.div
              className="absolute w-[240px] h-[240px] md:w-[340px] md:h-[340px] border-[1px] border-white/20 rounded-full bg-white/5 backdrop-blur-[8px] shadow-[0_0_40px_rgba(0,255,255,0.1)]"
              animate={{
                rotateX: [0, 20, 0, -20, 0],
                rotateY: [0, -30, 0, 30, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{ transformStyle: "preserve-3d" }}
            />

            {/* Glassmorphic Layer 2 (Diagonal) */}
            <motion.div
              className="absolute w-[260px] h-[260px] md:w-[380px] md:h-[380px] border-[1px] border-cyan-400/30 rounded-full bg-transparent"
              animate={{
                rotateX: [30, 0, -30, 0, 30],
                rotateZ: [0, 180, 360],
              }}
              transition={{
                rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                rotateZ: { duration: 25, repeat: Infinity, ease: "linear" }
              }}
              style={{ transformStyle: "preserve-3d" }}
            />

            {/* Floating Particles / Nodes */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 2
                }}
              />
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;