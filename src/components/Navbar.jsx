import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id.toLowerCase());
    section?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // close mobile menu
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50">
      
      <div className="
        flex items-center justify-between
        px-6 py-3
        rounded-2xl
        bg-white/10
        backdrop-blur-xl
        border border-white/20
        shadow-lg shadow-black/20
      ">

        {/* Logo */}
        <h1
          onClick={() => handleScroll("home")}
          className="text-white font-semibold text-lg tracking-wide cursor-pointer"
        >
          Mayank.dev
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm text-white/80">
          {["Home", "Projects", "About", "Skills", "Contact"].map((item) => (
            <li
              key={item}
              onClick={() => handleScroll(item)}
              className="cursor-pointer hover:text-white transition"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="
          mt-2 rounded-2xl
          bg-white/10 backdrop-blur-xl
          border border-white/20
          px-6 py-4 md:hidden
        ">
          <ul className="flex flex-col gap-4 text-white/80">
            {["Home", "Projects", "About", "Skills", "Contact"].map((item) => (
              <li
                key={item}
                onClick={() => handleScroll(item)}
                className="cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;