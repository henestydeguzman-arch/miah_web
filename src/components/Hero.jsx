import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import hero from "../assets/images/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden"
    >
      {/* Background */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10 }}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "70% center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/15" />

      {/* Baby Pink Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FFF8FA] via-[#FFF8FA]/70 to-transparent" />

      {/* Decorative Glow */}
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-pink-200/40 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-pink-100/40 blur-[120px]" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-8">

        <div className="max-w-2xl">

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            className="uppercase tracking-[8px] text-[#D98CA6]"
          >
            Portfolio • Makeup Artist
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .4 }}
            className="mt-6 font-serif text-7xl md:text-8xl leading-none text-[#2D2A2E]"
          >
            Beauty
            <br />
            Beyond
            <br />
            Makeup.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .8 }}
            className="mt-8 max-w-lg text-lg leading-8 text-gray-700"
          >
            Every face is a canvas, and every makeup look tells
            a story of confidence, elegance, and creativity.
          </motion.p>

       <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() =>
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: "smooth" })
  }
  className="mt-10 flex items-center gap-3 rounded-full bg-[#D98CA6] px-8 py-4 text-white shadow-2xl transition-all duration-300 hover:bg-[#C97593]"
>
  Explore Portfolio
  <FaArrowRight />
</motion.button>

        </div>

      </div>

      {/* Scroll */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center">

          <span className="mb-3 text-xs tracking-[5px] text-[#D98CA6]">
            SCROLL
          </span>

          <div className="flex h-14 w-8 justify-center rounded-full border border-[#D98CA6]">

            <motion.div
              animate={{ y: [6, 24, 6] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="mt-2 h-2 w-2 rounded-full bg-[#D98CA6]"
            />

          </div>

        </div>
      </motion.div>

    </section>
  );
}