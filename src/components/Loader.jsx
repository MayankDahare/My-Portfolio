import { useEffect, useRef } from "react";
import gsap from "gsap";

const Loader = () => {
  const lettersRef = useRef([]);

  useEffect(() => {
    const letters = lettersRef.current;

    // INITIAL REVEAL
    gsap.to(letters, {
      opacity: 1,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
    });

    // 🔥 REAL FLICKER LOOP (MAIN MAGIC)
    letters.forEach((el, i) => {
      gsap.timeline({ repeat: 4, delay: i * 0.05 })
        .to(el, {
          color: "#ffffff",
          duration: 0.05,
        })
        .to(el, {
          color: "rgba(255,255,255,0.1)",
          duration: 0.08,
        })
        .to(el, {
          color: "#ffffff",
          duration: 0.04,
        })
        .to(el, {
          color: "rgba(255,255,255,0.1)",
          duration: 0.06,
        });
    });

    // EXIT
    gsap.to("#loader", {
      opacity: 0,
      duration: 0.5,
      delay: 2,
      onComplete: () => {
        document.getElementById("loader").style.display = "none";
      },
    });

  }, []);

  const name = "MAYANK";

  return (
    <div
      id="loader"
      className="fixed inset-0 bg-black flex items-center justify-center z-[9999]"
    >
      <div className="flex gap-2">
        {name.split("").map((letter, i) => (
          <span
            key={i}
            ref={(el) => (lettersRef.current[i] = el)}
            className="loader-letter"
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Loader;