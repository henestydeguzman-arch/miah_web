import { motion } from "framer-motion";
import feature1 from "../assets/images/featured1.png";
import feature2 from "../assets/images/cakkyyy.png";
import feature3 from "../assets/images/featured.png";

const works = [
  {
    title: "Beauty Makeup",
    subtitle: "Elegant • Natural • Timeless",
    image: feature1,
  },
  {
    title: "Creative Makeup",
    subtitle: "Bold • Artistic • Editorial",
    image: feature2,
  },
  {
    title: "Special Effects",
    subtitle: "Illusion • Fantasy • Creativity",
    image: feature3,
  },
];

export default function Featured() {
  return (
    <section
      id="portfolio"
      className="bg-[#FFF8FA] py-32"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{opacity:0,y:50}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.8}}
          className="text-center mb-24"
        >
          <p className="uppercase tracking-[6px] text-[#D98CA6]">
            Portfolio
          </p>

          <h2 className="mt-4 text-6xl font-serif text-[#2D2A2E]">
            Featured Works
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            A collection of beauty, editorial, and artistic makeup
            creations that celebrate confidence and creativity.
          </p>
        </motion.div>

        <div className="space-y-32">

          {works.map((work, index) => (

            <motion.div
              key={index}
              initial={{opacity:0,y:80}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{duration:1}}
              className={`grid items-center gap-16 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              <motion.div
                whileHover={{scale:1.03}}
                transition={{duration:.5}}
                className="overflow-hidden rounded-[40px] shadow-2xl"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="h-[650px] w-full object-cover duration-700 hover:scale-110"
                />
              </motion.div>

              <div>

                <p className="uppercase tracking-[5px] text-[#D98CA6]">
                  {work.subtitle}
                </p>

                <h3 className="mt-5 text-5xl font-serif text-[#2D2A2E]">
                  {work.title}
                </h3>

                <p className="mt-6 leading-8 text-gray-600">
                  Every makeup look is thoughtfully crafted to enhance
                  natural beauty while reflecting each client's unique
                  personality and style. From timeless elegance to bold
                  artistic concepts, every detail matters.
                </p>


              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}