import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import profile from "../assets/profile.png";

const About = () => {
  return (
    <section id="about" className="bg-black text-white px-6 py-32 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/20 blur-[140px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* 🔥 IMAGE FIRST ON MOBILE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center items-center order-1 md:order-2"
        >
          <div className="relative">

            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-orange-500 blur-[100px] opacity-60"></div>

            <img
              src={profile}
              alt="profile"
              className="
                relative
                w-[260px] h-[260px]
                sm:w-[320px] sm:h-[320px]
                md:w-[380px] md:h-[380px]
                object-cover
                rounded-full
                border-4 border-orange-500
                shadow-[0_0_40px_rgba(255,115,0,0.4)]
              "
            />

          </div>
        </motion.div>

        {/* 🔥 TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 order-2 md:order-1"
        >

          <p className="text-sm text-gray-400 uppercase tracking-widest">
            HELLO!
          </p>

          {/* NAME */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            I’m{" "}
            <span className="text-orange-500">
              Mayank Dahare
            </span>
          </h2>

          {/* ROLE */}
          <p className="text-orange-400 font-medium text-lg">
            Full-stack Developer • AI Enthusiast
          </p>

          {/* 🔥 STRONG LINE */}
          <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
            I turn ideas into{" "}
            <span className="text-orange-500">
              scalable real-world products.
            </span>
          </h3>

          {/* DESCRIPTION */}
          <p className="text-gray-400 max-w-lg">
            I specialize in building high-performance full-stack applications using MERN and modern tools.
            My focus is on clean architecture, scalability, and delivering products that actually solve problems.
          </p>

          {/* BUTTON */}
          <button className="
            px-6 py-3
            bg-orange-500
            rounded-full
            font-medium
            hover:bg-orange-400
            transition
            shadow-[0_0_20px_rgba(255,115,0,0.5)]
          ">
            Let’s Talk
          </button>

          {/* 🔥 REAL ICONS */}
          <div className="flex gap-5 pt-4 text-xl">

            <a href="https://github.com/MayankDahare" className="text-white hover:text-orange-500 transition">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/mayank-dahare/" className="text-blue-500 hover:scale-110 transition">
              <FaLinkedin />
            </a>

            <a href="https://www.instagram.com/mayank.dahare_/" className="text-pink-500 hover:scale-110 transition">
              <FaInstagram />
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default About;