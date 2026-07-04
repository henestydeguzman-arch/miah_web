import { motion } from "framer-motion";
import about from "../assets/images/broken.png";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFF8FA] py-32"
    >
      {/* Background Glow */}
      <div className="absolute -right-32 top-0 h-[450px] w-[450px] rounded-full bg-pink-100 blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-20 px-8 lg:grid-cols-2">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="overflow-hidden rounded-[40px] shadow-2xl">
            <img
              src={about}
              alt="About"
              className="h-[700px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[6px] text-[#D98CA6]">
            About Me
          </p>

          <h2 className="mt-5 font-serif text-6xl leading-tight text-[#2D2A2E]">
            Every Face
            <br />
            Tells
            <br />
            A Story.
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-600">
            Hi! I'm <strong>Miah Crystal De Guzman</strong>, a passionate makeup artist dedicated
            to enhancing natural beauty through creativity, elegance, and
            artistry. From soft glam to bold editorial looks, every makeup
            application is crafted to highlight confidence and individuality.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8">

            <div>
              <h3 className="text-5xl font-bold text-[#D98CA6]">5+</h3>
              <p className="text-gray-600">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-[#D98CA6]">2+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}