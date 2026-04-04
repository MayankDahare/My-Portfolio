import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-black text-white px-6 py-28 relative overflow-hidden">

      {/* 🔥 BACKGROUND GRADIENT GLOW */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-green-500/10 via-transparent to-transparent blur-[120px]"></div>

      {/* 🔥 BIG FADED TEXT */}
      <h1 className="
        absolute top-20 left-1/2 -translate-x-1/2
        text-[120px] md:text-[180px]
        font-bold text-white/5
        pointer-events-none
      ">
        CONTACT
      </h1>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >

          {/* Badge */}
          <div className="inline-block px-4 py-1 rounded-full border border-white/20 text-sm">
            Contact
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Get in touch
          </h2>

          <p className="text-gray-400 max-w-md">
            Have questions or want to work together?  
            Let’s build something impactful.
          </p>

          {/* INFO CARDS */}
          <div className="space-y-4">

            {/* Email */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-green-400 transition">
              <div className="flex items-center gap-4">
                <FaEnvelope />
                <div>
                  <p className="text-sm text-gray-400">Email us</p>
                  <p className="text-sm">mayankdahare56@gmail.com</p>
                </div>
              </div>
              <span>↗</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-green-400 transition">
              <div className="flex items-center gap-4">
                <FaPhone />
                <div>
                  <p className="text-sm text-gray-400">Call us</p>
                  <p className="text-sm">+91 9893362709</p>
                </div>
              </div>
              <span>↗</span>
            </div>

            {/* Location */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-green-400 transition">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-sm">Madhya Pradesh, India</p>
                </div>
              </div>
              <span>↗</span>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="
            p-6 sm:p-8
            rounded-2xl
            bg-white/5
            border border-white/10
            backdrop-blur-xl
            shadow-[0_0_40px_rgba(0,255,150,0.05)]
          "
        >

          <form className="space-y-5">

            {/* INPUT */}
            <input
              type="text"
              placeholder="Name"
              className="
                w-full p-4 rounded-lg
                bg-black border border-white/10
                focus:border-green-400 focus:outline-none
              "
            />

            <input
              type="email"
              placeholder="Email"
              className="
                w-full p-4 rounded-lg
                bg-black border border-white/10
                focus:border-green-400 focus:outline-none
              "
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="
                w-full p-4 rounded-lg
                bg-black border border-white/10
                focus:border-green-400 focus:outline-none
              "
            ></textarea>

            {/* BUTTON */}
            <button
              type="submit"
              className="
                w-full py-4
                bg-white text-black
                rounded-lg font-medium
                hover:opacity-90
                transition
              "
            >
              Submit
            </button>

          </form>

        </motion.div>

      </div>

    </section>
  );
};

export default Contact;