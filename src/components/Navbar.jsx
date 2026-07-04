import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const links = [
    {
      name: "Home",
      id: "home",
    },
    {
      name: "About",
      id: "about",
    },
    {
      name: "Portfolio",
      id: "portfolio",
    },
    {
      name: "Gallery",
      id: "gallery",
    },
    {
      name: "Contact",
      id: "contact",
    },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div
        className={`mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-full px-8 py-4 transition-all duration-500 ${
          scrolled
            ? "bg-white/70 shadow-2xl backdrop-blur-xl"
            : "bg-white/20 backdrop-blur-md"
        }`}
      >
        {/* Logo */}

        <h1
          onClick={() => scrollToSection("home")}
          className="cursor-pointer font-serif text-3xl font-semibold tracking-wider text-[#D98CA6]"
        >
          MD
        </h1>

        {/* Desktop */}

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className="relative text-[15px] font-medium text-[#2D2A2E] transition hover:text-[#D98CA6]"
              >
                {item.name}

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#D98CA6] transition-all duration-300 hover:w-full"></span>
              </button>
            </li>
          ))}
        </ul>

        {/* Right */}

        <div className="hidden items-center gap-5 md:flex">
        

          <a
            href="https://www.facebook.com/share/184HpQEpDt/"
            target="_blank"
            rel="noreferrer"
            className="text-white transition hover:scale-110"
          >
            <FaFacebookF size={18} />
          </a>

          <button
            onClick={() => scrollToSection("contact")}
            className="rounded-full bg-[#D98CA6] px-7 py-3 text-white transition-all duration-300 hover:scale-105 hover:bg-[#C86F8E]"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="text-[#D98CA6] md:hidden"
        >
          {open ? <FaTimes size={24} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-4 rounded-3xl bg-white/90 p-6 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-6">
            {links.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-lg font-medium text-[#2D2A2E]"
              >
                {item.name}
              </button>
            ))}

            <button
              onClick={() => scrollToSection("contact")}
              className="mt-3 rounded-full bg-[#D98CA6] py-3 text-white"
            >
              Book Now
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}