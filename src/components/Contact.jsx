import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8FA] to-[#FDECEF] py-32"
    >
      {/* Background Decorations */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-pink-200/40 blur-[160px]" />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-pink-100/60 blur-[180px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-8 lg:grid-cols-2">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >
          <p className="uppercase tracking-[8px] text-[#D98CA6]">
            Get In Touch
          </p>

          <h2 className="mt-6 font-serif text-6xl leading-none text-[#2D2A2E] md:text-7xl">
            Let's Create
            <br />
            Your Dream
            <br />
            Look.
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-600">
            Whether it's your wedding day, graduation, photoshoot,
            birthday, or a creative collaboration,
            I'd love to help you feel confident, beautiful,
            and unforgettable.
          </p>

          <div className="mt-12 space-y-6">

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D98CA6] text-white shadow-lg">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Email
                </p>

                <h3 className="font-semibold">
                  hello@miahmakeup.com
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D98CA6] text-white shadow-lg">
                <FaPhone />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Phone
                </p>

                <h3 className="font-semibold">
                  +63 9912482005
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D98CA6] text-white shadow-lg">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Malabon, Manila
                </p>

                <h3 className="font-semibold">
                  Philippines
                </h3>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="rounded-[40px] border border-white/50 bg-white/60 p-10 shadow-2xl backdrop-blur-xl"
        >

          <h3 className="font-serif text-4xl text-[#2D2A2E]">
            Ready to Book?
          </h3>

          <p className="mt-4 text-gray-600">
            Let's talk about your special event.
          </p>

          <input
            type="text"
            placeholder="Your Name"
            className="mt-8 w-full rounded-xl border border-pink-100 bg-white p-4 outline-none focus:border-[#D98CA6]"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="mt-5 w-full rounded-xl border border-pink-100 bg-white p-4 outline-none focus:border-[#D98CA6]"
          />

          <textarea
            rows="5"
            placeholder="Tell me about your event..."
            className="mt-5 w-full rounded-xl border border-pink-100 bg-white p-4 outline-none focus:border-[#D98CA6]"
          />

          <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#D98CA6] py-4 font-medium text-white transition hover:bg-[#C97593]">
            Send Message
            <FaArrowRight />
          </button>

          <div className="mt-10 flex justify-center gap-5">

    
            <a
              href="#"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF3F7] text-[#D98CA6] transition hover:scale-110"
            >
              <FaFacebookF size={20} />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}