import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 py-16 relative overflow-hidden">

      {/* 🔥 GLOW */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-green-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* TOP */}
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* LEFT */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">
              Mayank.dev
            </h2>
            <p className="text-gray-400 text-sm max-w-xs">
              Building scalable full-stack applications and real-world digital products.
            </p>
          </div>

          {/* CENTER */}
          <div className="space-y-4">
            <h3 className="text-sm text-gray-400 uppercase">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-sm">
              <a href="#home" className="hover:text-green-400 transition">Home</a>
              <a href="#about" className="hover:text-green-400 transition">About</a>
              <a href="#projects" className="hover:text-green-400 transition">Projects</a>
              <a href="#contact" className="hover:text-green-400 transition">Contact</a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            <h3 className="text-sm text-gray-400 uppercase">
              Connect
            </h3>

            <div className="flex gap-5 text-xl">

              <a href="https://github.com/MayankDahare" className="hover:text-green-400 transition">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/mayank-dahare/" className="hover:text-blue-500 transition">
                <FaLinkedin />
              </a>

              <a href="https://www.instagram.com/mayank.dahare_/" className="hover:text-pink-500 transition">
                <FaInstagram />
              </a>

            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Mayank Dahare. All rights reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;